import { readFileSync } from "node:fs";
import path from "node:path";
import { getTableName, is } from "drizzle-orm";
import { getTableConfig, SQLiteTable } from "drizzle-orm/sqlite-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { applyLocalMigrations, type LocalD1, openLocalD1 } from "../../../scripts/lib/local-d1";
import { createDb, type Database } from "./client";
import * as t from "./schema";

/*
 * Le schéma, vérifié sur une vraie D1 : les migrations donnent les tables de schema.ts, et chaque
 * contrainte de 05-merise.md §5 refuse ce qu'elle doit refuser. Le message de SQLite porte le nom
 * de la contrainte : un test ne peut pas passer pour une autre raison que la bonne.
 */

const NOW = new Date("2026-12-22T10:00:00Z");
let local: LocalD1;
let db: Database;

const user = (id: string, over = {}) => ({
  id,
  name: "Awa",
  email: `${id}@exemple.test`,
  createdAt: NOW,
  updatedAt: NOW,
  ...over,
});
const organization = (id: string, over = {}) => ({
  id,
  name: "Chez Awa",
  slug: `espace-${id}`,
  createdAt: NOW,
  ...over,
});
const member = (id: string, over = {}) => ({
  id,
  organizationId: "o1",
  userId: "u1",
  role: "owner" as const,
  createdAt: NOW,
  ...over,
});
const media = (id: string, over = {}) => ({
  id,
  organizationId: "o1",
  r2Key: `ws/o1/${id}.webp`,
  mime: "image/webp" as const,
  bytes: 1000,
  width: 800,
  height: 600,
  sha256: `sha-${id}`,
  createdAt: NOW,
  ...over,
});
const page = (id: string, over = {}) => ({
  id,
  organizationId: "o1",
  slug: `page-${id}`,
  name: "Chez Awa",
  createdAt: NOW,
  updatedAt: NOW,
  ...over,
});
const hours = (over = {}) => ({ pageId: "p1", day: 1, slot: 0, opens: "08:00", closes: "12:00", ...over });
const link = (code: string, over = {}) => ({ code, pageId: "p1", createdAt: NOW, ...over });
const report = (id: string, over = {}) => ({ id, pageId: "p1", reason: "scam" as const, createdAt: NOW, ...over });

/** Valeur que TypeScript refuserait déjà : on vérifie ici que la base la refuse aussi. */
const forced = (value: unknown) => value as never;

/** Texte complet de l'erreur : Drizzle range celle de D1 dans `cause`. */
async function refusal(query: PromiseLike<unknown>): Promise<string> {
  try {
    await query;
  } catch (error) {
    let text = "";
    for (let current = error; current instanceof Error; current = current.cause) text += `${current.message}\n`;
    return text;
  }
  throw new Error("La base a accepté une ligne qu'elle devait refuser.");
}

const CHECK = (name: string) => `CHECK constraint failed: ${name}`;
const UNIQUE = "UNIQUE constraint failed";
const FOREIGN_KEY = "FOREIGN KEY constraint failed";
const NOT_NULL = "NOT NULL constraint failed";

beforeAll(async () => {
  local = await openLocalD1();
  await applyLocalMigrations(local.d1);
  db = createDb(local.d1);
  await db.batch([
    db.insert(t.user).values([user("u1"), user("u2")]),
    db.insert(t.organization).values([organization("o1"), organization("o2")]),
    db.insert(t.member).values(member("m1")),
    db.insert(t.media).values(media("img1")),
    db.insert(t.page).values(page("p1")),
  ]);
});

afterAll(() => local.dispose());

describe("Migrations", () => {
  it("suivent le modèle logique documenté (05-merise.md §4)", () => {
    const doc = readFileSync(path.resolve(import.meta.dirname, "../../../docs/architecture/05-merise.md"), "utf8");
    const model = doc.split("```text\n")[1]?.split("\n```")[0]?.replace(/--.*$/gm, "") ?? "";
    const documented = Object.fromEntries(
      [...model.matchAll(/^(\w+)\(([^)]*)\)/gm)].map(([, name, columns]) => [
        name,
        columns!
          .split(",")
          .map((column) => column.replace("#", "").trim())
          .sort(),
      ]),
    );
    const actual = Object.fromEntries(
      Object.values(t)
        .filter((value) => is(value, SQLiteTable))
        .map(getTableConfig)
        .map((config) => [config.name, config.columns.map((column) => column.name).sort()]),
    );
    expect(actual).toEqual(documented);
  });

  it("créent exactement les tables et les colonnes du schéma", async () => {
    const tables = Object.values(t).filter((value) => is(value, SQLiteTable));
    const { results } = await local.d1
      .prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name <> 'd1_migrations'",
      )
      .all<{ name: string }>();
    expect(results.map((row) => row.name).sort()).toEqual(tables.map(getTableName).sort());

    for (const table of tables) {
      const config = getTableConfig(table);
      const columns = await local.d1
        .prepare(`SELECT name, "notnull" AS required FROM pragma_table_info('${config.name}')`)
        .all<{ name: string; required: number }>();
      const key = new Set(config.primaryKeys.flatMap((pk) => pk.columns.map((column) => column.name)));
      const actual = columns.results.map((row) => row.name).sort();
      expect(actual, config.name).toEqual(config.columns.map((column) => column.name).sort());
      for (const column of config.columns) {
        if (column.primary || key.has(column.name)) continue;
        const row = columns.results.find((candidate) => candidate.name === column.name);
        expect(row?.required, `${config.name}.${column.name}`).toBe(column.notNull ? 1 : 0);
      }
    }
  });

  it("ne rejouent rien la deuxième fois", async () => {
    expect(await applyLocalMigrations(local.d1)).toEqual([]);
  });

  it("installent le plan gratuit et ses quotas (D-015)", async () => {
    const [free] = await db.select().from(t.plan);
    expect(free).toEqual({
      code: "free",
      name: "Gratuit",
      limits: { pages: 3, members: 1, storage_mb: 250, links: 25, links_per_page: 5, analytics_days: 90 },
    });
  });

  it("rangent stat_daily sans ROWID", async () => {
    const row = await local.d1
      .prepare("SELECT sql FROM sqlite_master WHERE name = 'stat_daily'")
      .first<{ sql: string }>();
    expect(row?.sql).toMatch(/WITHOUT ROWID$/);
  });

  it("gardent les inscriptions déjà reçues par la liste d'attente (D-034)", async () => {
    const before = await openLocalD1();
    try {
      /* L'état de dev.tiekmoi.com : la table créée par le code, sans suivi de migration. */
      await applyLocalMigrations(before.d1, (file) => file.startsWith("0001"));
      await before.d1.prepare("DROP TABLE d1_migrations").run();
      const values = {
        id: "w1",
        email: "awa@exemple.cm",
        source: "accueil",
        consentAt: "2026-12-21",
        createdAt: "2026-12-21",
      };
      await createDb(before.d1).insert(t.waitlistEntry).values(values);
      await applyLocalMigrations(before.d1);
      expect(await createDb(before.d1).select().from(t.waitlistEntry)).toEqual([
        { ...values, sector: null, city: null },
      ]);
    } finally {
      await before.dispose();
    }
  });
});

describe("La base refuse : identité et espaces", () => {
  it("deux comptes avec le même email, même avec une autre casse (RG-01)", async () => {
    expect(await refusal(db.insert(t.user).values(user("u3", { email: "U1@Exemple.TEST" })))).toContain(
      "user_email_uq",
    );
  });

  it("un rôle inconnu, sur la plateforme, dans un espace ou dans une invitation (RG-03, RG-04)", async () => {
    expect(await refusal(db.insert(t.user).values(user("u3", { role: forced("root") })))).toContain(
      CHECK("user_role_ck"),
    );
    expect(await refusal(db.insert(t.member).values(member("m2", { userId: "u2", role: forced("chef") })))).toContain(
      CHECK("member_role_ck"),
    );
    const invite = {
      id: "i1",
      organizationId: "o1",
      inviterId: "u1",
      email: "b@exemple.test",
      role: forced("owner"),
      expiresAt: NOW,
      createdAt: NOW,
    };
    expect(await refusal(db.insert(t.invitation).values(invite))).toContain(CHECK("invitation_role_ck"));
    expect(
      await refusal(db.insert(t.invitation).values({ ...invite, role: "admin", status: forced("perdue") })),
    ).toContain(CHECK("invitation_status_ck"));
  });

  it("deux propriétaires, ou deux fois le même membre, dans un espace (RG-02)", async () => {
    expect(await refusal(db.insert(t.member).values(member("m2", { userId: "u2" })))).toContain(UNIQUE);
    expect(await refusal(db.insert(t.member).values(member("m2", { role: "viewer" })))).toContain(UNIQUE);
  });

  it("un slug d'espace invalide ou déjà pris", async () => {
    for (const slug of ["ab", "Chez-Awa", "chez awa", "a".repeat(49)]) {
      expect(await refusal(db.insert(t.organization).values(organization("o3", { slug }))), slug).toContain(
        CHECK("organization_slug_ck"),
      );
    }
    expect(await refusal(db.insert(t.organization).values(organization("o3", { slug: "espace-o1" })))).toContain(
      UNIQUE,
    );
  });

  it("un plan inconnu, ou des quotas illisibles (RG-05)", async () => {
    expect(await refusal(db.insert(t.organization).values(organization("o3", { planCode: "or" })))).toContain(
      FOREIGN_KEY,
    );
    expect(
      await refusal(local.d1.prepare("INSERT INTO plan (code, name, limits) VALUES ('x', 'X', '{pages')").run()),
    ).toContain(CHECK("plan_limits_ck"));
  });

  it("une session ou un membre sans utilisateur", async () => {
    const session = { id: "s1", token: "jeton", userId: "fantome", expiresAt: NOW, createdAt: NOW, updatedAt: NOW };
    expect(await refusal(db.insert(t.session).values(session))).toContain(FOREIGN_KEY);
    expect(await refusal(db.insert(t.member).values(member("m2", { userId: "fantome", role: "viewer" })))).toContain(
      FOREIGN_KEY,
    );
  });
});

describe("La base refuse : médias et pages", () => {
  it("un SVG, un fichier trop lourd ou trop grand (RG-13)", async () => {
    const cases = [
      [{ mime: forced("image/svg+xml") }, "media_mime_ck"],
      [{ bytes: 8 * 1024 * 1024 + 1 }, "media_bytes_ck"],
      [{ bytes: 0 }, "media_bytes_ck"],
      [{ width: 8001 }, "media_width_ck"],
      [{ height: 0 }, "media_height_ck"],
    ] as const;
    for (const [over, name] of cases) {
      expect(await refusal(db.insert(t.media).values(media("img2", over)))).toContain(CHECK(name));
    }
  });

  it("deux fois la même image dans un espace, mais pas dans deux espaces", async () => {
    expect(await refusal(db.insert(t.media).values(media("img2", { sha256: "sha-img1" })))).toContain(UNIQUE);
    await db.insert(t.media).values(media("img3", { organizationId: "o2", sha256: "sha-img1" }));
  });

  it("une page au contenu hors règle", async () => {
    const cases = [
      [{ slug: "Page_1" }, "page_slug_ck"],
      [{ status: forced("archivee") }, "page_status_ck"],
      [{ name: "" }, "page_name_ck"],
      [{ name: "a".repeat(121) }, "page_name_ck"],
      [{ description: "a".repeat(2001) }, "page_description_ck"],
      [{ accent: "bleu" }, "page_accent_ck"],
      [{ accent: "#3047B8" }, "page_accent_ck"],
      [{ layoutStyle: forced("vitrine") }, "page_layout_style_ck"],
      [{ orderVerb: forced("acheter") }, "page_order_verb_ck"],
      [{ latitude: 91, longitude: 9 }, "page_latitude_ck"],
      [{ latitude: 4, longitude: 181 }, "page_longitude_ck"],
      [{ latitude: 4 }, "page_position_ck"],
    ] as const;
    for (const [over, name] of cases) {
      expect(await refusal(db.insert(t.page).values(page("p2", over))), JSON.stringify(over)).toContain(CHECK(name));
    }
    for (const column of ["good_to_know", "directions", "payments"]) {
      const write = local.d1.prepare(`UPDATE page SET ${column} = '[momo' WHERE id = 'p1'`).run();
      expect(await refusal(write)).toContain(CHECK(`page_${column}_ck`));
    }
    const noindex = local.d1.prepare("UPDATE page SET seo_noindex = 2 WHERE id = 'p1'").run();
    expect(await refusal(noindex)).toContain(CHECK("page_seo_noindex_ck"));
  });

  it("un slug de page déjà pris, même par un autre espace (RG-06)", async () => {
    expect(await refusal(db.insert(t.page).values(page("p2", { slug: "page-p1", organizationId: "o2" })))).toContain(
      UNIQUE,
    );
  });

  it("une page sans espace, ou une photo inconnue", async () => {
    expect(await refusal(db.insert(t.page).values(page("p2", { organizationId: "fantome" })))).toContain(FOREIGN_KEY);
    expect(await refusal(db.insert(t.page).values(page("p2", { logoMediaId: "fantome" })))).toContain(FOREIGN_KEY);
    expect(await refusal(db.insert(t.page).values(page("p2", { name: forced(null) })))).toContain(NOT_NULL);
  });

  it("des horaires impossibles ou en double (RG-10)", async () => {
    const cases = [
      [{ day: 0 }, "page_hours_day_ck"],
      [{ day: 8 }, "page_hours_day_ck"],
      [{ slot: 2 }, "page_hours_slot_ck"],
      [{ opens: "8h00" }, "page_hours_opens_ck"],
      [{ closes: "12:75" }, "page_hours_closes_ck"],
      [{ opens: "18:00", closes: "12:00" }, "page_hours_order_ck"],
    ] as const;
    for (const [over, name] of cases) {
      expect(await refusal(db.insert(t.pageHours).values(hours(over)))).toContain(CHECK(name));
    }
    await db.insert(t.pageHours).values(hours());
    expect(await refusal(db.insert(t.pageHours).values(hours()))).toContain(UNIQUE);
  });

  it("un réseau inconnu, en double, ou une adresse dangereuse (RG-11, RG-12)", async () => {
    const social = { pageId: "p1", network: "instagram" as const, url: "https://instagram.com/awa" };
    expect(await refusal(db.insert(t.pageSocial).values({ ...social, network: forced("myspace") }))).toContain(
      CHECK("page_social_network_ck"),
    );
    expect(await refusal(db.insert(t.pageSocial).values({ ...social, url: "javascript:alert(1)" }))).toContain(
      CHECK("page_social_url_ck"),
    );
    await db.insert(t.pageSocial).values(social);
    expect(await refusal(db.insert(t.pageSocial).values(social))).toContain(UNIQUE);
  });

  it("une 13e photo, une légende ou un texte alternatif trop longs (RG-14)", async () => {
    const photo = { pageId: "p1", mediaId: "img1", position: 0 };
    expect(await refusal(db.insert(t.pageGallery).values({ ...photo, position: 12 }))).toContain(
      CHECK("page_gallery_position_ck"),
    );
    expect(await refusal(db.insert(t.pageGallery).values({ ...photo, caption: "a".repeat(141) }))).toContain(
      CHECK("page_gallery_caption_ck"),
    );
    expect(await refusal(db.insert(t.pageGallery).values({ ...photo, alt: "a".repeat(201) }))).toContain(
      CHECK("page_gallery_alt_ck"),
    );
    await db.insert(t.pageGallery).values(photo);
    expect(await refusal(db.insert(t.pageGallery).values({ ...photo, mediaId: "img3" }))).toContain(UNIQUE);
  });

  it("un article sans nom, à prix négatif, de durée nulle ou en trop (RG-22)", async () => {
    const service = { id: "s1", pageId: "p1", position: 0, name: "Croissant", price: 500 };
    const cases = [
      [{ name: "" }, "page_service_name_ck"],
      [{ price: -1 }, "page_service_price_ck"],
      [{ minutes: 0 }, "page_service_minutes_ck"],
      [{ position: 30 }, "page_service_position_ck"],
    ] as const;
    for (const [over, name] of cases) {
      expect(await refusal(db.insert(t.pageService).values({ ...service, ...over }))).toContain(CHECK(name));
    }
    await db.insert(t.pageService).values(service);
    expect(await refusal(db.insert(t.pageService).values({ ...service, id: "s2" }))).toContain(UNIQUE);
  });

  it("un repère mal placé ou en double (RG-23)", async () => {
    const landmark = { pageId: "p1", relation: "face" as const, kind: "pharmacie", name: "Pharmacie", say: "En face" };
    expect(await refusal(db.insert(t.pageLandmark).values({ ...landmark, relation: forced("dessus") }))).toContain(
      CHECK("page_landmark_relation_ck"),
    );
    await db.insert(t.pageLandmark).values(landmark);
    expect(await refusal(db.insert(t.pageLandmark).values(landmark))).toContain(UNIQUE);
  });
});

describe("La base refuse : partage, statistiques, modération", () => {
  it("un code trop court, un canal inconnu ou un style illisible (RG-15)", async () => {
    expect(await refusal(db.insert(t.shortLink).values(link("abc")))).toContain(CHECK("short_link_code_ck"));
    expect(await refusal(db.insert(t.shortLink).values(link("K7QM2X", { channel: forced("fax") })))).toContain(
      CHECK("short_link_channel_ck"),
    );
    await db.insert(t.shortLink).values(link("K7QM2X"));
    expect(await refusal(db.insert(t.shortLink).values(link("K7QM2X")))).toContain(UNIQUE);
    const style = local.d1.prepare("UPDATE short_link SET qr_style = '{' WHERE code = 'K7QM2X'").run();
    expect(await refusal(style)).toContain(CHECK("short_link_qr_style_ck"));
  });

  it("un jour mal écrit, ou deux totaux pour la même mesure (RG-16)", async () => {
    const stat = { pageId: "p1", day: "2026-12-22", metric: "page_view", value: 3 };
    expect(await refusal(db.insert(t.statDaily).values({ ...stat, day: "22/12/2026" }))).toContain(
      CHECK("stat_daily_day_ck"),
    );
    await db.insert(t.statDaily).values(stat);
    expect(await refusal(db.insert(t.statDaily).values(stat))).toContain(UNIQUE);
  });

  it("un signalement sans motif connu, trop long ou au statut inconnu (RG-17)", async () => {
    const cases = [
      [{ reason: forced("bof") }, "report_reason_ck"],
      [{ detail: "a".repeat(2001) }, "report_detail_ck"],
      [{ status: forced("perdu") }, "report_status_ck"],
    ] as const;
    for (const [over, name] of cases) {
      expect(await refusal(db.insert(t.report).values(report("r1", over)))).toContain(CHECK(name));
    }
  });

  it("un journal ou un flag au JSON illisible", async () => {
    const audit =
      "INSERT INTO audit_log (id, action, target_type, target_id, meta, created_at) VALUES ('a1','x','y','z','{',1)";
    expect(await refusal(local.d1.prepare(audit).run())).toContain(CHECK("audit_log_meta_ck"));
    const flag = "INSERT INTO feature_flag (key, rule, updated_at) VALUES ('f', '{', 1)";
    expect(await refusal(local.d1.prepare(flag).run())).toContain(CHECK("feature_flag_rule_ck"));
  });

  it("deux inscriptions à la liste d'attente pour un même email (RG-20)", async () => {
    const entry = {
      id: "w1",
      email: "awa@exemple.cm",
      source: "accueil",
      consentAt: "2026-12-21",
      createdAt: "2026-12-21",
    };
    await db.insert(t.waitlistEntry).values(entry);
    expect(await refusal(db.insert(t.waitlistEntry).values({ ...entry, id: "w2", email: "AWA@exemple.cm" }))).toContain(
      UNIQUE,
    );
  });
});

describe("Suppressions en cascade", () => {
  it("supprimer un espace emporte ses pages et ses médias, et garde l'audit", async () => {
    await db.batch([
      db.insert(t.organization).values(organization("o9")),
      db.insert(t.media).values(media("img9", { organizationId: "o9" })),
      db.insert(t.page).values(page("p9", { organizationId: "o9", logoMediaId: "img9" })),
      db.insert(t.pageHours).values(hours({ pageId: "p9" })),
      db.insert(t.auditLog).values({
        id: "a9",
        organizationId: "o9",
        action: "workspace.delete",
        targetType: "organization",
        targetId: "o9",
        createdAt: NOW,
      }),
    ]);
    await local.d1.prepare("DELETE FROM organization WHERE id = 'o9'").run();
    const count = (sql: string) => local.d1.prepare(sql).first<number>("n");
    expect(await count("SELECT count(*) AS n FROM page WHERE id = 'p9'")).toBe(0);
    expect(await count("SELECT count(*) AS n FROM media WHERE id = 'img9'")).toBe(0);
    expect(await count("SELECT count(*) AS n FROM page_hours WHERE page_id = 'p9'")).toBe(0);
    expect(await count("SELECT count(*) AS n FROM audit_log WHERE id = 'a9' AND organization_id IS NULL")).toBe(1);
  });
});
