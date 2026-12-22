/*
 * Ce que les outils gratuits encodent, en fonctions pures (testées) : lien WhatsApp wa.me,
 * réseau Wi-Fi (format WIFI: reconnu par les appareils photo Android et iPhone) et carte de
 * visite (vCard 3.0). Rien ne quitte le navigateur : les outils calculent tout sur place.
 */

/** Chiffres seuls ; un numéro camerounais à 9 chiffres reçoit l'indicatif 237. */
export function normalizePhone(raw: string, countryCode = "237"): string {
  const digits = raw.replace(/\D/g, "").replace(/^00/, "");
  if (!digits) return "";
  const cc = countryCode.replace(/\D/g, "") || "237";
  if (digits.startsWith(cc) && digits.length > cc.length + 6) return digits;
  return `${cc}${digits.replace(/^0+/, "")}`;
}

export function whatsappLink(phone: string, message = "", countryCode = "237"): string {
  const number = normalizePhone(phone, countryCode);
  if (number.length < 8) return "";
  const text = message.trim();
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

const escapeWifi = (value: string) => value.replace(/([\\;,:"])/g, "\\$1");

export function wifiPayload({
  ssid,
  password = "",
  security = "WPA",
  hidden = false,
}: {
  ssid: string;
  password?: string;
  security?: "WPA" | "WEP" | "nopass";
  hidden?: boolean;
}): string {
  if (!ssid.trim()) return "";
  const kind = password ? security : "nopass";
  const pass = kind === "nopass" ? "" : `P:${escapeWifi(password)};`;
  return `WIFI:T:${kind};S:${escapeWifi(ssid.trim())};${pass}${hidden ? "H:true;" : ""};`;
}

const escapeVCard = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

export interface BusinessCard {
  name: string;
  title?: string;
  company?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  city?: string;
}

export function vcardPayload(card: BusinessCard): string {
  const name = card.name.trim();
  if (!name) return "";
  const parts = name.split(/\s+/);
  const family = parts.length > 1 ? parts.slice(1).join(" ") : "";
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(family)};${escapeVCard(parts[0])};;;`,
    `FN:${escapeVCard(name)}`,
  ];
  if (card.company?.trim()) lines.push(`ORG:${escapeVCard(card.company.trim())}`);
  if (card.title?.trim()) lines.push(`TITLE:${escapeVCard(card.title.trim())}`);
  const phone = card.phone ? normalizePhone(card.phone) : "";
  if (phone) lines.push(`TEL;TYPE=CELL:+${phone}`);
  const whatsapp = card.whatsapp ? whatsappLink(card.whatsapp) : "";
  if (whatsapp) lines.push(`URL;TYPE=WhatsApp:${whatsapp}`);
  if (card.email?.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(card.email.trim())) {
    lines.push(`EMAIL;TYPE=WORK:${card.email.trim()}`);
  }
  const site = card.website?.trim();
  if (site) lines.push(`URL:${/^https?:\/\//i.test(site) ? site : `https://${site}`}`);
  if (card.city?.trim()) lines.push(`ADR;TYPE=WORK:;;;${escapeVCard(card.city.trim())};;;Cameroun`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}
