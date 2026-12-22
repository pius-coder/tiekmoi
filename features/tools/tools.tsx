"use client";

import { CheckIcon } from "@solar-icons/react/linear/check";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { SquareTopDownIcon } from "@solar-icons/react/linear/square-top-down";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel, TextArea, TextField } from "@/components/ui/field";
import { NdopMotifGlyph, NdopTexture } from "@/components/ui/ndop";
import { Segmented } from "@/components/ui/segmented";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { type BusinessCard, vcardPayload, whatsappLink, wifiPayload } from "./payloads";
import { QrOutput } from "./qr-output";

/*
 * Les trois outils gratuits (10-seo §3) : lien WhatsApp, générateur de QR code, carte de
 * visite QR. Tout se calcule dans le navigateur ; rien n'est envoyé ni enregistré.
 */

const panel = "flex min-w-0 flex-col gap-4 rounded-[24px] bg-bg-surface p-5 shadow-(--shadow-border) sm:p-6";

function CopyButton({ value, label = "Copier le lien" }: { value: string; label?: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <Button
      variant="surface"
      size="lg"
      disabled={!value}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          haptic("success");
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          haptic("error");
        }
      }}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "Copié" : label}
    </Button>
  );
}

function Labeled({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <Field className="flex flex-col gap-1.5">
      <FieldLabel>{label}</FieldLabel>
      {children}
      {hint ? <FieldDescription>{hint}</FieldDescription> : null}
    </Field>
  );
}

/* ---- Lien WhatsApp ------------------------------------------------------------------- */

export function WhatsappLinkTool() {
  const [country, setCountry] = React.useState("237");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("Bonjour, je viens de votre page. ");
  const link = whatsappLink(phone, message, country);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className={panel}>
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
          <Labeled label="Indicatif">
            <TextField
              value={country}
              onValueChange={(next) => setCountry(next.replace(/\D/g, "").slice(0, 4))}
              inputMode="numeric"
              leading={<span>+</span>}
              clearable={false}
              aria-label="Indicatif du pays"
            />
          </Labeled>
          <Labeled label="Numéro WhatsApp">
            <TextField
              value={phone}
              onValueChange={setPhone}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="6 99 12 34 56"
            />
          </Labeled>
        </div>
        <Labeled
          label="Message prêt (facultatif)"
          hint="Il s'affiche déjà écrit quand le client ouvre la conversation."
        >
          <TextArea value={message} onChange={(event) => setMessage(event.target.value)} minRows={2} maxRows={5} />
        </Labeled>
        <output
          aria-live="polite"
          className={cn(
            "block rounded-[16px] px-4 py-3 font-mono text-[13px] break-all",
            link ? "bg-success-subtle text-success-text" : "bg-bg-fill text-text-tertiary",
          )}
        >
          {link || "https://wa.me/237…"}
        </output>
        <div className="grid grid-cols-2 gap-2">
          <CopyButton value={link} />
          <Button
            variant="whatsapp"
            size="lg"
            disabled={!link}
            onClick={() => window.open(link, "_blank", "noopener,noreferrer")}
          >
            <SquareTopDownIcon />
            Tester
          </Button>
        </div>
      </div>
      <div className={panel}>
        <p className="text-headline">Son QR code</p>
        <QrOutput value={link} fileName="qr-whatsapp" emptyLabel="Saisissez un numéro : son QR code apparaît ici." />
      </div>
    </div>
  );
}

/* ---- Générateur de QR code ----------------------------------------------------------- */

type QrKind = "lien" | "texte" | "wifi" | "whatsapp";

export function QrCodeTool() {
  const [kind, setKind] = React.useState<QrKind>("lien");
  const [url, setUrl] = React.useState("");
  const [text, setText] = React.useState("");
  const [ssid, setSsid] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [ink, setInk] = React.useState("#1b2350");

  const value =
    kind === "lien"
      ? url.trim()
        ? /^[a-z][a-z0-9+.-]*:/i.test(url.trim())
          ? url.trim()
          : `https://${url.trim()}`
        : ""
      : kind === "texte"
        ? text.trim()
        : kind === "wifi"
          ? wifiPayload({ ssid, password })
          : whatsappLink(phone);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className={panel}>
        <Segmented<QrKind>
          aria-label="Type de QR code"
          value={kind}
          onValueChange={setKind}
          options={[
            { value: "lien", label: "Lien" },
            { value: "texte", label: "Texte" },
            { value: "wifi", label: "Wi-Fi" },
            { value: "whatsapp", label: "WhatsApp" },
          ]}
        />
        {kind === "lien" ? (
          <Labeled label="Adresse du lien" hint="Votre page, votre menu, votre fiche Google…">
            <TextField
              value={url}
              onValueChange={setUrl}
              type="url"
              inputMode="url"
              placeholder="tiekmoi.com/b/votre-commerce"
            />
          </Labeled>
        ) : null}
        {kind === "texte" ? (
          <Labeled label="Texte">
            <TextArea
              value={text}
              onChange={(event) => setText(event.target.value)}
              minRows={3}
              maxRows={6}
              placeholder="Horaires, code promo…"
            />
          </Labeled>
        ) : null}
        {kind === "wifi" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Labeled label="Nom du réseau">
              <TextField value={ssid} onValueChange={setSsid} placeholder="Maquis-Chez-Awa" autoComplete="off" />
            </Labeled>
            <Labeled label="Mot de passe" hint="Vide pour un réseau ouvert.">
              <TextField value={password} onValueChange={setPassword} type="text" autoComplete="off" />
            </Labeled>
          </div>
        ) : null}
        {kind === "whatsapp" ? (
          <Labeled label="Numéro WhatsApp" hint="Indicatif +237 ajouté automatiquement.">
            <TextField value={phone} onValueChange={setPhone} type="tel" inputMode="tel" placeholder="6 99 12 34 56" />
          </Labeled>
        ) : null}
        <div className="flex flex-col gap-2">
          <p className="text-subhead font-medium">Couleur</p>
          <div className="flex gap-2">
            {["#1b2350", "#3047b8", "#0b6b3a", "#7a3b12", "#111111"].map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Couleur ${color}`}
                aria-pressed={ink === color}
                onClick={() => {
                  setInk(color);
                  haptic("selection");
                }}
                className={cn(
                  "size-9 rounded-full ring-offset-2 ring-offset-bg-surface transition-[scale,box-shadow] duration-200 pressed:scale-90",
                  ink === color ? "ring-2 ring-text-primary" : "ring-0",
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
        <p className="rounded-[16px] bg-accent-subtle px-4 py-3 text-subhead text-accent-text text-pretty">
          Rien n&apos;est envoyé : le QR code est calculé dans votre navigateur et ne périme jamais.
        </p>
      </div>
      <div className={panel}>
        <p className="text-headline">Votre QR code</p>
        <QrOutput value={value} ink={ink} fileName={`qr-${kind}`} />
      </div>
    </div>
  );
}

/* ---- Carte de visite QR -------------------------------------------------------------- */

const emptyCard: BusinessCard = {
  name: "",
  title: "",
  company: "",
  phone: "",
  whatsapp: "",
  email: "",
  website: "",
  city: "",
};

export function BusinessCardTool() {
  const [card, setCard] = React.useState<BusinessCard>(emptyCard);
  const vcard = vcardPayload(card);
  const set = (key: keyof BusinessCard) => (next: string) => setCard((current) => ({ ...current, [key]: next }));

  const downloadVcf = () => {
    if (!vcard) return;
    const href = URL.createObjectURL(new Blob([vcard], { type: "text/vcard;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = href;
    link.download = `${card.name.trim().toLowerCase().replace(/\s+/g, "-") || "contact"}.vcf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 1000);
    haptic("success");
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className={panel}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Labeled label="Nom et prénom">
            <TextField value={card.name} onValueChange={set("name")} autoComplete="name" placeholder="Awa Ndongo" />
          </Labeled>
          <Labeled label="Fonction">
            <TextField
              value={card.title}
              onValueChange={set("title")}
              autoComplete="organization-title"
              placeholder="Gérante"
            />
          </Labeled>
          <Labeled label="Entreprise">
            <TextField
              value={card.company}
              onValueChange={set("company")}
              autoComplete="organization"
              placeholder="Pâtisserie Saint-Michel"
            />
          </Labeled>
          <Labeled label="Ville">
            <TextField
              value={card.city}
              onValueChange={set("city")}
              autoComplete="address-level2"
              placeholder="Douala"
            />
          </Labeled>
          <Labeled label="Téléphone">
            <TextField
              value={card.phone}
              onValueChange={set("phone")}
              type="tel"
              inputMode="tel"
              placeholder="6 99 12 34 56"
            />
          </Labeled>
          <Labeled label="WhatsApp">
            <TextField
              value={card.whatsapp}
              onValueChange={set("whatsapp")}
              type="tel"
              inputMode="tel"
              placeholder="Le même ou un autre"
            />
          </Labeled>
          <Labeled label="Email">
            <TextField
              value={card.email}
              onValueChange={set("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
            />
          </Labeled>
          <Labeled label="Site ou page">
            <TextField
              value={card.website}
              onValueChange={set("website")}
              type="url"
              inputMode="url"
              placeholder="tiekmoi.com/b/…"
            />
          </Labeled>
        </div>
        <Button variant="surface" size="lg" disabled={!vcard} onClick={downloadVcf}>
          <DownloadMinimalisticIcon />
          Télécharger le contact (.vcf)
        </Button>
      </div>
      <div className={panel}>
        {/* Aperçu de la carte imprimable : recto avec les coordonnées, QR à droite. */}
        <div className="relative isolate flex aspect-[85/55] w-full overflow-hidden rounded-[18px] bg-accent-solid p-4 text-text-on-accent shadow-raised">
          <NdopTexture corner="top-right" size={180} seed={7} tone="on-accent" strength={0.7} />
          <div className="relative flex min-w-0 flex-1 flex-col justify-between">
            <NdopMotifGlyph motif="losange" className="size-6 opacity-80" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-headline">{card.name || "Votre nom"}</span>
              <span className="truncate text-footnote opacity-80">
                {[card.title, card.company].filter(Boolean).join(" · ") || "Fonction · Entreprise"}
              </span>
              <span className="mt-1 truncate font-mono text-[11px] opacity-80">{card.phone || "+237 …"}</span>
            </div>
          </div>
        </div>
        <QrOutput
          value={vcard}
          fileName="carte-de-visite-qr"
          emptyLabel="Saisissez au moins votre nom : le QR code apparaît ici."
        />
      </div>
    </div>
  );
}
