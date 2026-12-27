import { sql } from "drizzle-orm";
import {
  check,
  customType,
  index,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
  unique,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

/*
 * Schéma D1, version exécutable du MPD (docs/architecture/05-merise.md §5). Le document change
 * d'abord, puis ce fichier, puis `bun run db:generate` écrit la migration.
 *
 * - Seul src/lib/dal importe src/lib/db (check:arch).
 * - Chaque CHECK porte un nom : un refus de la base dit quelle règle est violée. Les colonnes y
 *   sont écrites en SQL brut, pour que la migration reste lisible.
 * - Les tables d'identité et d'espace portent les noms de champs attendus par Better Auth 1.7.
 * - Dates : entiers en millisecondes Unix, sauf waitlist_entry, écrite avant ce schéma (0001).
 */

export const PLATFORM_ROLES = ["user", "support", "moderator", "superadmin"] as const;
export const WORKSPACE_ROLES = ["owner", "admin", "editor", "viewer"] as const;
export const INVITABLE_ROLES = ["admin", "editor", "viewer"] as const;
export const INVITATION_STATUSES = ["pending", "accepted", "rejected", "canceled"] as const;
export const IMAGE_MIMES = ["image/jpeg", "image/png", "image/webp", "image/avif"] as const;
export const PAGE_STATUSES = ["draft", "published", "suspended"] as const;
export const PAGE_STYLES = ["devanture", "comptoir", "quartier"] as const;
export const ORDER_VERBS = ["commander", "reserver"] as const;
export const LANDMARK_RELATIONS = ["face", "gauche", "droite"] as const;
export const SOCIAL_NETWORKS = ["instagram", "facebook", "tiktok", "linkedin", "x", "youtube"] as const;
export const LINK_CHANNELS = ["qr", "link", "social", "print", "other"] as const;
export const REPORT_REASONS = ["phishing", "scam", "illegal", "impersonation", "other"] as const;
export const REPORT_STATUSES = ["open", "dismissed", "actioned"] as const;
export const PAYMENT_METHODS = ["momo", "orange", "especes", "carte"] as const;

/** Quotas d'un plan (04 §6, RG-05), stockés en JSON dans plan.limits. */
export interface PlanLimits {
  pages: number;
  members: number;
  storage_mb: number;
  links: number;
  links_per_page: number;
  analytics_days: number;
}

const oneOf = (column: string, values: readonly string[]) =>
  sql.raw(`${column} IN (${values.map((value) => `'${value}'`).join(", ")})`);
const between = (column: string, min: number, max: number) => sql.raw(`${column} BETWEEN ${min} AND ${max}`);
const maxLength = (column: string, max: number) => sql.raw(`length(${column}) <= ${max}`);
const isSlug = sql.raw("slug NOT GLOB '*[^a-z0-9-]*' AND length(slug) BETWEEN 3 AND 48");
const isTime = (column: string) => sql.raw(`${column} GLOB '[0-2][0-9]:[0-5][0-9]'`);
const isJson = (column: string) => sql.raw(`json_valid(${column})`);

const id = () => text("id").primaryKey();
const date = (name: string) => integer(name, { mode: "timestamp_ms" });
const flag = (name: string) => integer(name, { mode: "boolean" });
/** Texte jamais nul : vide quand le commerçant n'a rien saisi. */
const freeText = (name: string) => text(name).notNull().default("");
/** Comparaison sans tenir compte de la casse, inconnue de Drizzle. */
const emailNoCase = customType<{ data: string }>({ dataType: () => "text COLLATE NOCASE" });

/* ---- Identité (Better Auth) ------------------------------------------------------------- */

export const user = sqliteTable(
  "user",
  {
    id: id(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: flag("email_verified").notNull().default(false),
    image: text("image"),
    role: text("role", { enum: PLATFORM_ROLES }).notNull().default("user"),
    banned: flag("banned").notNull().default(false),
    banReason: text("ban_reason"),
    banExpires: date("ban_expires"),
    twoFactorEnabled: flag("two_factor_enabled").notNull().default(false),
    createdAt: date("created_at").notNull(),
    updatedAt: date("updated_at").notNull(),
  },
  (t) => [
    uniqueIndex("user_email_uq").on(sql`lower(${t.email})`),
    check("user_role_ck", oneOf("role", PLATFORM_ROLES)),
  ],
);

export const session = sqliteTable(
  "session",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    token: text("token").notNull().unique("session_token_uq"),
    expiresAt: date("expires_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    impersonatedBy: text("impersonated_by").references(() => user.id, { onDelete: "set null" }),
    activeOrganizationId: text("active_organization_id"),
    createdAt: date("created_at").notNull(),
    updatedAt: date("updated_at").notNull(),
  },
  (t) => [index("session_user_idx").on(t.userId)],
);

export const account = sqliteTable(
  "account",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: date("access_token_expires_at"),
    refreshTokenExpiresAt: date("refresh_token_expires_at"),
    scope: text("scope"),
    /** Haché par Better Auth (scrypt), jamais en clair. */
    password: text("password"),
    createdAt: date("created_at").notNull(),
    updatedAt: date("updated_at").notNull(),
  },
  (t) => [index("account_user_idx").on(t.userId)],
);

export const verification = sqliteTable(
  "verification",
  {
    id: id(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: date("expires_at").notNull(),
    createdAt: date("created_at").notNull(),
    updatedAt: date("updated_at").notNull(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

export const twoFactor = sqliteTable(
  "two_factor",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    secret: text("secret").notNull(),
    backupCodes: text("backup_codes").notNull(),
    verified: flag("verified").default(true),
    failedVerificationCount: integer("failed_verification_count").default(0),
    lockedUntil: date("locked_until"),
  },
  (t) => [index("two_factor_user_idx").on(t.userId), index("two_factor_secret_idx").on(t.secret)],
);

/* ---- Espaces ---------------------------------------------------------------------------- */

export const plan = sqliteTable(
  "plan",
  {
    code: text("code").primaryKey(),
    name: text("name").notNull(),
    limits: text("limits", { mode: "json" }).$type<PlanLimits>().notNull(),
  },
  () => [check("plan_limits_ck", isJson("limits"))],
);

export const organization = sqliteTable(
  "organization",
  {
    id: id(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique("organization_slug_uq"),
    logo: text("logo"),
    metadata: text("metadata"),
    planCode: text("plan_code")
      .notNull()
      .default("free")
      .references(() => plan.code),
    createdAt: date("created_at").notNull(),
    deletedAt: date("deleted_at"),
  },
  () => [check("organization_slug_ck", isSlug)],
);

export const member = sqliteTable(
  "member",
  {
    id: id(),
    organizationId: text("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    role: text("role", { enum: WORKSPACE_ROLES }).notNull(),
    createdAt: date("created_at").notNull(),
  },
  (t) => [
    unique("member_org_user_uq").on(t.organizationId, t.userId),
    /* RG-02 : un seul propriétaire par espace. */
    uniqueIndex("member_one_owner_uq")
      .on(t.organizationId)
      .where(sql`role = 'owner'`),
    index("member_user_idx").on(t.userId),
    check("member_role_ck", oneOf("role", WORKSPACE_ROLES)),
  ],
);

export const invitation = sqliteTable(
  "invitation",
  {
    id: id(),
    organizationId: text("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    inviterId: text("inviter_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    role: text("role", { enum: INVITABLE_ROLES }).notNull(),
    status: text("status", { enum: INVITATION_STATUSES }).notNull().default("pending"),
    expiresAt: date("expires_at").notNull(),
    createdAt: date("created_at").notNull(),
  },
  (t) => [
    index("invitation_org_idx").on(t.organizationId),
    index("invitation_email_idx").on(t.email),
    check("invitation_role_ck", oneOf("role", INVITABLE_ROLES)),
    check("invitation_status_ck", oneOf("status", INVITATION_STATUSES)),
  ],
);

/* ---- Médias ----------------------------------------------------------------------------- */

export const media = sqliteTable(
  "media",
  {
    id: id(),
    organizationId: text("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    uploadedBy: text("uploaded_by").references(() => user.id, { onDelete: "set null" }),
    r2Key: text("r2_key").notNull().unique("media_r2_key_uq"),
    mime: text("mime", { enum: IMAGE_MIMES }).notNull(),
    bytes: integer("bytes").notNull(),
    width: integer("width").notNull(),
    height: integer("height").notNull(),
    sha256: text("sha256").notNull(),
    credit: freeText("credit"),
    createdAt: date("created_at").notNull(),
  },
  (t) => [
    unique("media_org_sha256_uq").on(t.organizationId, t.sha256),
    check("media_mime_ck", oneOf("mime", IMAGE_MIMES)),
    check("media_bytes_ck", between("bytes", 1, 8 * 1024 * 1024)),
    check("media_width_ck", between("width", 1, 8000)),
    check("media_height_ck", between("height", 1, 8000)),
  ],
);

/* ---- Pages ------------------------------------------------------------------------------ */

export const page = sqliteTable(
  "page",
  {
    id: id(),
    organizationId: text("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    slug: text("slug").notNull().unique("page_slug_uq"),
    status: text("status", { enum: PAGE_STATUSES }).notNull().default("draft"),
    name: text("name").notNull(),
    tagline: freeText("tagline"),
    category: freeText("category"),
    schemaType: text("schema_type").notNull().default("LocalBusiness"),
    description: freeText("description"),
    city: freeText("city"),
    neighborhood: freeText("neighborhood"),
    accent: text("accent").notNull().default("#3047b8"),
    logoMediaId: text("logo_media_id").references(() => media.id, { onDelete: "set null" }),
    coverMediaId: text("cover_media_id").references(() => media.id, { onDelete: "set null" }),
    phone: freeText("phone"),
    whatsapp: freeText("whatsapp"),
    whatsappMessage: freeText("whatsapp_message"),
    email: freeText("email"),
    website: freeText("website"),
    address: freeText("address"),
    mapUrl: freeText("map_url"),
    hoursNote: freeText("hours_note"),
    goodToKnow: text("good_to_know", { mode: "json" }).$type<string[]>().notNull().default([]),
    cta1Label: freeText("cta1_label"),
    cta1Url: freeText("cta1_url"),
    cta2Label: freeText("cta2_label"),
    cta2Url: freeText("cta2_url"),
    reviewUrl: freeText("review_url"),
    vcardName: freeText("vcard_name"),
    vcardTitle: freeText("vcard_title"),
    timezone: text("timezone").notNull().default("Africa/Douala"),
    layoutStyle: text("layout_style", { enum: PAGE_STYLES }).notNull().default("devanture"),
    servicesTitle: freeText("services_title"),
    orderVerb: text("order_verb", { enum: ORDER_VERBS }).notNull().default("commander"),
    street: freeText("street"),
    crossStreet: freeText("cross_street"),
    directions: text("directions", { mode: "json" }).$type<string[]>().notNull().default([]),
    payments: text("payments", { mode: "json" }).$type<(typeof PAYMENT_METHODS)[number][]>().notNull().default([]),
    latitude: real("latitude"),
    longitude: real("longitude"),
    seoNoindex: flag("seo_noindex").notNull().default(false),
    publishedAt: date("published_at"),
    createdAt: date("created_at").notNull(),
    updatedAt: date("updated_at").notNull(),
    deletedAt: date("deleted_at"),
  },
  (t) => [
    index("page_org_idx")
      .on(t.organizationId)
      .where(sql`deleted_at IS NULL`),
    check("page_slug_ck", isSlug),
    check("page_status_ck", oneOf("status", PAGE_STATUSES)),
    check("page_name_ck", between("length(name)", 1, 120)),
    check("page_description_ck", maxLength("description", 2000)),
    check("page_accent_ck", sql.raw(`accent GLOB '#${"[0-9a-f]".repeat(6)}'`)),
    check("page_layout_style_ck", oneOf("layout_style", PAGE_STYLES)),
    check("page_order_verb_ck", oneOf("order_verb", ORDER_VERBS)),
    check("page_good_to_know_ck", isJson("good_to_know")),
    check("page_directions_ck", isJson("directions")),
    check("page_payments_ck", isJson("payments")),
    check("page_latitude_ck", between("latitude", -90, 90)),
    check("page_longitude_ck", between("longitude", -180, 180)),
    check("page_position_ck", sql.raw("(latitude IS NULL) = (longitude IS NULL)")),
    check("page_seo_noindex_ck", sql.raw("seo_noindex IN (0, 1)")),
  ],
);

/** Articles et prestations de la commande composée (RG-22). */
export const pageService = sqliteTable(
  "page_service",
  {
    id: id(),
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    name: text("name").notNull(),
    detail: freeText("detail"),
    price: integer("price").notNull(),
    minutes: integer("minutes"),
    mediaId: text("media_id").references(() => media.id, { onDelete: "set null" }),
  },
  (t) => [
    unique("page_service_position_uq").on(t.pageId, t.position),
    check("page_service_position_ck", between("position", 0, 29)),
    check("page_service_name_ck", between("length(name)", 1, 80)),
    check("page_service_price_ck", sql.raw("price >= 0")),
    check("page_service_minutes_ck", sql.raw("minutes > 0")),
  ],
);

/** Repères du quartier (RG-23) : un par position autour de la porte. */
export const pageLandmark = sqliteTable(
  "page_landmark",
  {
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    relation: text("relation", { enum: LANDMARK_RELATIONS }).notNull(),
    kind: text("kind").notNull(),
    name: text("name").notNull(),
    say: text("say").notNull(),
  },
  (t) => [
    primaryKey({ name: "page_landmark_pk", columns: [t.pageId, t.relation] }),
    check("page_landmark_relation_ck", oneOf("relation", LANDMARK_RELATIONS)),
  ],
);

/** Horaires (RG-10) : un jour absent est un jour fermé. */
export const pageHours = sqliteTable(
  "page_hours",
  {
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    day: integer("day").notNull(),
    slot: integer("slot").notNull().default(0),
    opens: text("opens").notNull(),
    closes: text("closes").notNull(),
  },
  (t) => [
    primaryKey({ name: "page_hours_pk", columns: [t.pageId, t.day, t.slot] }),
    check("page_hours_day_ck", between("day", 1, 7)),
    check("page_hours_slot_ck", sql.raw("slot IN (0, 1)")),
    check("page_hours_opens_ck", isTime("opens")),
    check("page_hours_closes_ck", isTime("closes")),
    check("page_hours_order_ck", sql.raw("closes > opens")),
  ],
);

export const pageSocial = sqliteTable(
  "page_social",
  {
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    network: text("network", { enum: SOCIAL_NETWORKS }).notNull(),
    url: text("url").notNull(),
  },
  (t) => [
    primaryKey({ name: "page_social_pk", columns: [t.pageId, t.network] }),
    check("page_social_network_ck", oneOf("network", SOCIAL_NETWORKS)),
    check("page_social_url_ck", sql.raw("url LIKE 'https://%'")),
  ],
);

/** Anciens slugs (RG-07) : redirigés, et réservés 12 mois. */
export const pageSlugHistory = sqliteTable(
  "page_slug_history",
  {
    slug: text("slug").primaryKey(),
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    replacedAt: date("replaced_at").notNull(),
  },
  (t) => [index("page_slug_history_page_idx").on(t.pageId)],
);

export const pageGallery = sqliteTable(
  "page_gallery",
  {
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    mediaId: text("media_id")
      .notNull()
      .references(() => media.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    caption: freeText("caption"),
    alt: freeText("alt"),
  },
  (t) => [
    primaryKey({ name: "page_gallery_pk", columns: [t.pageId, t.mediaId] }),
    unique("page_gallery_position_uq").on(t.pageId, t.position),
    check("page_gallery_position_ck", between("position", 0, 11)),
    check("page_gallery_caption_ck", maxLength("caption", 140)),
    check("page_gallery_alt_ck", maxLength("alt", 200)),
  ],
);

/* ---- Partage et statistiques ------------------------------------------------------------ */

export const shortLink = sqliteTable(
  "short_link",
  {
    code: text("code").primaryKey(),
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
    channel: text("channel", { enum: LINK_CHANNELS }).notNull().default("link"),
    utmSource: text("utm_source"),
    utmMedium: text("utm_medium"),
    utmCampaign: text("utm_campaign"),
    utmContent: text("utm_content"),
    active: flag("active").notNull().default(true),
    expiresAt: date("expires_at"),
    qrStyle: text("qr_style", { mode: "json" }).$type<Record<string, unknown>>(),
    createdAt: date("created_at").notNull(),
  },
  (t) => [
    index("short_link_page_idx").on(t.pageId),
    check("short_link_code_ck", between("length(code)", 6, 12)),
    check("short_link_channel_ck", oneOf("channel", LINK_CHANNELS)),
    check("short_link_qr_style_ck", sql.raw("qr_style IS NULL OR json_valid(qr_style)")),
  ],
);

/** Agrégats par jour (RG-16). WITHOUT ROWID est ajouté à la main dans la migration 0002. */
export const statDaily = sqliteTable(
  "stat_daily",
  {
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    day: text("day").notNull(),
    metric: text("metric").notNull(),
    dimension: freeText("dimension"),
    value: integer("value").notNull().default(0),
  },
  (t) => [
    primaryKey({ name: "stat_daily_pk", columns: [t.pageId, t.day, t.metric, t.dimension] }),
    check("stat_daily_day_ck", sql.raw("day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'")),
  ],
);

/* ---- Modération et plateforme ----------------------------------------------------------- */

export const report = sqliteTable(
  "report",
  {
    id: id(),
    pageId: text("page_id")
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
    reason: text("reason", { enum: REPORT_REASONS }).notNull(),
    detail: freeText("detail"),
    contactEmail: text("contact_email"),
    status: text("status", { enum: REPORT_STATUSES }).notNull().default("open"),
    decision: text("decision"),
    handledBy: text("handled_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: date("created_at").notNull(),
    handledAt: date("handled_at"),
  },
  (t) => [
    index("report_open_idx")
      .on(t.createdAt)
      .where(sql`status = 'open'`),
    index("report_page_idx").on(t.pageId),
    check("report_reason_ck", oneOf("reason", REPORT_REASONS)),
    check("report_detail_ck", maxLength("detail", 2000)),
    check("report_status_ck", oneOf("status", REPORT_STATUSES)),
  ],
);

/** Journal append-only (RG-18) : le DAL n'expose ni modification ni suppression. */
export const auditLog = sqliteTable(
  "audit_log",
  {
    id: id(),
    actorId: text("actor_id").references(() => user.id, { onDelete: "set null" }),
    organizationId: text("organization_id").references(() => organization.id, { onDelete: "set null" }),
    action: text("action").notNull(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id").notNull(),
    meta: text("meta", { mode: "json" }).$type<Record<string, unknown>>(),
    ip: text("ip"),
    createdAt: date("created_at").notNull(),
  },
  (t) => [
    index("audit_org_idx").on(t.organizationId, t.createdAt),
    check("audit_log_meta_ck", sql.raw("meta IS NULL OR json_valid(meta)")),
  ],
);

export const featureFlag = sqliteTable(
  "feature_flag",
  {
    key: text("key").primaryKey(),
    enabled: flag("enabled").notNull().default(false),
    rule: text("rule", { mode: "json" }).$type<Record<string, unknown>>(),
    updatedAt: date("updated_at").notNull(),
  },
  () => [check("feature_flag_rule_ck", sql.raw("rule IS NULL OR json_valid(rule)"))],
);

/**
 * Liste d'attente (RG-20) : créée par migrations/0001, avant ce schéma. Elle contient de vraies
 * inscriptions, donc aucune migration ne la recrée ni ne la vide (D-034).
 */
export const waitlistEntry = sqliteTable(
  "waitlist_entry",
  {
    id: id(),
    email: emailNoCase("email").notNull().unique("waitlist_entry_email_uq"),
    source: text("source").notNull(),
    sector: text("sector"),
    city: text("city"),
    consentAt: text("consent_at").notNull(),
    createdAt: text("created_at").notNull(),
  },
  (t) => [index("waitlist_entry_source_idx").on(t.source)],
);
