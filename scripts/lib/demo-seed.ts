/**
 * Jeu de données local : les trois commerces de démonstration, chacun dans son espace, avec son
 * propriétaire. Trois espaces séparés, pour pouvoir vérifier qu'aucun ne voit les autres.
 *
 * Fictif et réservé à la base locale : scripts/db.ts refuse de l'écrire ailleurs.
 */
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { inArray } from "drizzle-orm";
import { DEMO_PUBLIC_PAGES } from "../../src/features/public-page/demo-pages";
import type { PublicPage } from "../../src/features/public-page/types";
import type { Database } from "../../src/lib/db/client";
import * as t from "../../src/lib/db/schema";

const PUBLIC_DIR = path.resolve(import.meta.dirname, "../../public");
const CREATED_AT = new Date("2026-12-01T08:00:00Z");

export const demoIds = (page: PublicPage) => ({
  user: `demo-user-${page.slug}`,
  organization: `demo-org-${page.slug}`,
  page: page.id,
});

/** « +237 6 99 12 34 56 » → « +237699123456 » (E.164, 05 §2). */
const e164 = (phone = "") => phone.replace(/[^\d+]/g, "");

function demoRows(source: PublicPage) {
  const ids = demoIds(source);
  const mediaId = new Map(source.gallery.map((photo, index) => [photo.url, `${source.id}-photo-${index + 1}`]));

  return {
    user: {
      id: ids.user,
      name: `Propriétaire de ${source.name}`,
      email: `${source.slug}@demo.test`,
      emailVerified: true,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
    },
    organization: { id: ids.organization, name: source.name, slug: source.slug, createdAt: CREATED_AT },
    member: {
      id: `demo-member-${source.slug}`,
      organizationId: ids.organization,
      userId: ids.user,
      role: "owner" as const,
      createdAt: CREATED_AT,
    },
    media: source.gallery.map((photo) => {
      const file = path.join(PUBLIC_DIR, photo.url);
      return {
        id: mediaId.get(photo.url)!,
        organizationId: ids.organization,
        uploadedBy: ids.user,
        /* Clé `demo/…` : un fichier de public/, pas un objet R2 (05 §6, RG-13). */
        r2Key: photo.url.replace(/^\//, ""),
        mime: "image/webp" as const,
        bytes: statSync(file).size,
        width: photo.width,
        height: photo.height,
        sha256: createHash("sha256").update(readFileSync(file)).digest("hex"),
        credit: photo.credit ?? "",
        createdAt: CREATED_AT,
      };
    }),
    page: {
      id: ids.page,
      organizationId: ids.organization,
      slug: source.slug,
      status: "published" as const,
      name: source.name,
      tagline: source.tagline,
      category: source.category,
      schemaType: source.schemaType,
      description: source.description,
      city: source.city,
      neighborhood: source.neighborhood,
      accent: source.accent,
      phone: e164(source.phone),
      whatsapp: e164(source.whatsapp),
      whatsappMessage: source.whatsappMessage,
      email: source.email,
      website: source.website,
      address: source.address,
      mapUrl: source.mapUrl,
      hoursNote: source.hoursNote,
      goodToKnow: source.goodToKnow,
      cta1Label: source.cta?.label,
      cta1Url: source.cta?.url,
      cta2Label: source.ctaSecondary?.label,
      cta2Url: source.ctaSecondary?.url,
      reviewUrl: source.reviewUrl,
      vcardName: source.vcard?.fullName,
      vcardTitle: source.vcard?.jobTitle,
      timezone: source.timezone,
      layoutStyle: source.style,
      servicesTitle: source.servicesTitle,
      orderVerb: source.orderVerb === "Réserver" ? ("reserver" as const) : ("commander" as const),
      street: source.street,
      crossStreet: source.crossStreet,
      directions: source.directions,
      payments: source.payments,
      latitude: source.geo?.lat,
      longitude: source.geo?.lon,
      /* Commerces fictifs : jamais indexés. */
      seoNoindex: true,
      publishedAt: CREATED_AT,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
    },
    gallery: source.gallery.map((photo, position) => ({
      pageId: ids.page,
      mediaId: mediaId.get(photo.url)!,
      position,
      caption: photo.caption,
      alt: photo.alt,
    })),
    hours: source.hours.flatMap(({ day, ranges }) =>
      ranges.map((range, slot) => ({ pageId: ids.page, day, slot, opens: range.open, closes: range.close })),
    ),
    socials: Object.entries(source.socials).map(([network, url]) => ({
      pageId: ids.page,
      network: network as (typeof t.SOCIAL_NETWORKS)[number],
      url,
    })),
    services: (source.services ?? []).map((service, position) => ({
      id: `${source.id}-${service.id}`,
      pageId: ids.page,
      position,
      name: service.name,
      detail: service.detail,
      price: service.price,
      minutes: service.minutes,
      mediaId: service.photo ? mediaId.get(service.photo) : undefined,
    })),
    landmarks: (source.landmarks ?? []).map(({ icon, ...landmark }) => ({
      pageId: ids.page,
      kind: icon,
      ...landmark,
    })),
  };
}

/** Remet les trois commerces dans leur état d'origine. Ne touche à aucune autre ligne. */
export async function seedDemo(db: Database) {
  const sets = DEMO_PUBLIC_PAGES.map(demoRows);
  await db.batch([
    /* Supprimer l'espace emporte sa page, ses médias et ses membres (ON DELETE CASCADE). */
    db.delete(t.organization).where(
      inArray(
        t.organization.id,
        sets.map((set) => set.organization.id),
      ),
    ),
    db.delete(t.user).where(
      inArray(
        t.user.id,
        sets.map((set) => set.user.id),
      ),
    ),
    ...sets.flatMap((set) => [
      db.insert(t.user).values(set.user),
      db.insert(t.organization).values(set.organization),
      db.insert(t.member).values(set.member),
      /* Une ligne par requête : D1 accepte 100 paramètres au plus. */
      ...set.media.map((row) => db.insert(t.media).values(row)),
      db.insert(t.page).values(set.page),
      ...set.gallery.map((row) => db.insert(t.pageGallery).values(row)),
      ...set.hours.map((row) => db.insert(t.pageHours).values(row)),
      ...set.socials.map((row) => db.insert(t.pageSocial).values(row)),
      ...set.services.map((row) => db.insert(t.pageService).values(row)),
      ...set.landmarks.map((row) => db.insert(t.pageLandmark).values(row)),
    ]),
  ]);
  return sets.map((set) => set.page.slug);
}
