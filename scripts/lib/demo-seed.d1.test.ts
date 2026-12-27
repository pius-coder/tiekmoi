import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEMO_PUBLIC_PAGES } from "../../src/features/public-page/demo-pages";
import { createDb, type Database } from "../../src/lib/db/client";
import * as t from "../../src/lib/db/schema";
import { demoIds, seedDemo } from "./demo-seed";
import { applyLocalMigrations, type LocalD1, openLocalD1 } from "./local-d1";

let local: LocalD1;
let db: Database;

beforeAll(async () => {
  local = await openLocalD1();
  await applyLocalMigrations(local.d1);
  db = createDb(local.d1);
  await seedDemo(db);
});

afterAll(() => local.dispose());

describe("Jeu de données local", () => {
  it("range chaque commerce de démonstration dans son propre espace", async () => {
    const pages = await db.select().from(t.page);
    expect(pages.map((page) => page.slug).sort()).toEqual(DEMO_PUBLIC_PAGES.map((page) => page.slug).sort());
    expect(new Set(pages.map((page) => page.organizationId)).size).toBe(DEMO_PUBLIC_PAGES.length);
    expect(pages.every((page) => page.status === "published" && page.seoNoindex)).toBe(true);
  });

  it("garde tout le contenu affiché : photos créditées, horaires, articles, repères", async () => {
    for (const source of DEMO_PUBLIC_PAGES) {
      const { page: pageId } = demoIds(source);
      const [page] = await db.select().from(t.page).where(eq(t.page.id, pageId));
      expect(page).toMatchObject({
        name: source.name,
        city: source.city,
        neighborhood: source.neighborhood,
        layoutStyle: source.style,
        directions: source.directions,
        payments: source.payments,
        goodToKnow: source.goodToKnow,
        latitude: source.geo?.lat,
      });
      expect(page?.phone).toMatch(/^\+237\d{9}$/);

      const gallery = await db
        .select({ alt: t.pageGallery.alt, caption: t.pageGallery.caption, key: t.media.r2Key, credit: t.media.credit })
        .from(t.pageGallery)
        .innerJoin(t.media, eq(t.media.id, t.pageGallery.mediaId))
        .where(eq(t.pageGallery.pageId, pageId))
        .orderBy(t.pageGallery.position);
      expect(gallery).toEqual(
        source.gallery.map((photo) => ({
          alt: photo.alt,
          caption: photo.caption,
          key: photo.url.slice(1),
          credit: photo.credit,
        })),
      );

      const hours = await db.select().from(t.pageHours).where(eq(t.pageHours.pageId, pageId));
      expect(hours).toHaveLength(source.hours.flatMap((day) => day.ranges).length);
      const services = await db.select().from(t.pageService).where(eq(t.pageService.pageId, pageId));
      expect(services.map((service) => service.price).sort()).toEqual(
        source.services?.map((item) => item.price).sort(),
      );
      expect(services.filter((service) => service.mediaId)).toHaveLength(
        source.services?.filter((s) => s.photo).length ?? 0,
      );
      const landmarks = await db.select().from(t.pageLandmark).where(eq(t.pageLandmark.pageId, pageId));
      expect(landmarks).toHaveLength(source.landmarks?.length ?? 0);
    }
  });

  it("se rejoue sans doublon, et sans toucher aux autres lignes", async () => {
    const now = new Date();
    await db.insert(t.organization).values({ id: "autre", name: "Autre", slug: "autre-espace", createdAt: now });
    await db.update(t.page).set({ name: "Nom modifié" });
    await seedDemo(db);
    const names = (await db.select({ name: t.page.name }).from(t.page)).map((page) => page.name);
    expect(names.sort()).toEqual(DEMO_PUBLIC_PAGES.map((page) => page.name).sort());
    expect(await db.select().from(t.organization).where(eq(t.organization.id, "autre"))).toHaveLength(1);
  });
});
