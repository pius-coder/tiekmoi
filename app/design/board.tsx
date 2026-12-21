"use client";

import * as React from "react";
import { AddCircleIcon } from "@solar-icons/react/linear/add-circle";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { Chart2Icon } from "@solar-icons/react/linear/chart-2";
import { Chart2Icon as Chart2BoldIcon } from "@solar-icons/react/bold/chart-2";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { GlobalIcon } from "@solar-icons/react/linear/global";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { Home2Icon as Home2BoldIcon } from "@solar-icons/react/bold/home-2";
import { LinkIcon } from "@solar-icons/react/linear/link";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { PenIcon } from "@solar-icons/react/linear/pen";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { QrCodeIcon } from "@solar-icons/react/linear/qr-code";
import { QrCodeIcon as QrCodeBoldIcon } from "@solar-icons/react/bold/qr-code";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { SettingsIcon as SettingsBoldIcon } from "@solar-icons/react/bold/settings";
import { ShareIcon } from "@solar-icons/react/linear/share";
import { ShopIcon } from "@solar-icons/react/linear/shop";
import { StarIcon } from "@solar-icons/react/bold/star";
import { TrashBinTrashIcon } from "@solar-icons/react/linear/trash-bin-trash";
import { Alert, AlertContent, AlertTrigger } from "@/components/ui/alert";
import { Button, IconButton } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { NavBar, NdopPattern, PhoneFrame, TabBar } from "@/components/ui/chrome";
import { Avatar, Badge, Progress, Skeleton, StatusDot, StorageMeter } from "@/components/ui/display";
import { Field, FieldDescription, FieldError, FieldLabel, TextArea, TextField } from "@/components/ui/field";
import { useIsland } from "@/components/ui/island";
import { ListIcon, ListItem, ListSection } from "@/components/ui/list";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroupSeparator,
  ContextMenuItem,
  ContextMenuTrigger,
  Menu,
  MenuContent,
  MenuGroupSeparator,
  MenuItem,
  MenuTrigger,
  Select,
} from "@/components/ui/popover-menu";
import { useTheme, type ThemeChoice } from "@/components/ui/provider";
import { Segmented } from "@/components/ui/segmented";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTrigger } from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useLongPress } from "@/components/ui/use-long-press";
import { hapticsEnabled, setHapticsEnabled } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import colors from "@/design/colors.json";

/* ---------------------------------------------------------------------------- */

function Section({
  id,
  title,
  rule,
  children,
  className,
}: {
  id: string;
  title: string;
  rule?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-border-separator py-10 first:border-t-0"
    >
      <div className="mb-6 flex flex-col gap-1">
        <h2 id={`${id}-title`} className="text-title-2">
          {title}
        </h2>
        {rule ? <p className="max-w-[60ch] text-subhead text-text-secondary text-pretty">{rule}</p> : null}
      </div>
      <div className={cn("flex flex-col gap-6", className)}>{children}</div>
    </section>
  );
}

function Specimen({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-footnote font-semibold tracking-[0.05em] text-text-tertiary uppercase">{label}</p>
      <div className={cn("flex flex-wrap items-center gap-3", className)}>{children}</div>
    </div>
  );
}

const sections = [
  ["couleurs", "Couleurs"],
  ["typographie", "Typographie"],
  ["boutons", "Boutons"],
  ["controles", "Contrôles"],
  ["champs", "Champs"],
  ["listes", "Listes"],
  ["menus", "Menus"],
  ["feuilles", "Feuilles et alertes"],
  ["ile", "Île"],
  ["affichage", "Affichage"],
  ["iphone", "iPhone"],
] as const;

/* ---------------------------------------------------------------------------- */

const HAPTICS_EVENT = "tiekmoi:haptics";

function subscribeHaptics(listener: () => void) {
  window.addEventListener(HAPTICS_EVENT, listener);
  return () => window.removeEventListener(HAPTICS_EVENT, listener);
}

export function DesignBoard() {
  const { theme, setTheme } = useTheme();
  const haptics = React.useSyncExternalStore(subscribeHaptics, hapticsEnabled, () => true);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-24 sm:px-8">
      <header className="sticky top-0 z-30 -mx-4 mb-2 flex flex-wrap items-center gap-3 px-4 py-3 material-bar sm:-mx-8 sm:px-8">
        <div className="me-auto flex items-center gap-3">
          <span className="relative grid size-9 place-items-center overflow-hidden rounded-[10px] bg-accent-solid text-text-on-accent squircle">
            <NdopPattern opacity={0.5} className="text-white" />
            <QrCodeBoldIcon className="relative size-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-headline">tiekmoi UI Kit</span>
            <span className="text-footnote text-text-secondary">Direction Ndop · Base UI · Mona Sans · Solar</span>
          </div>
        </div>
        <Segmented<ThemeChoice>
          aria-label="Thème"
          size="sm"
          value={theme}
          onValueChange={setTheme}
          options={[
            { value: "system", label: "Système" },
            { value: "light", label: "Clair" },
            { value: "dark", label: "Sombre" },
          ]}
          className="w-60"
        />
        <label className="flex items-center gap-2 text-subhead text-text-secondary">
          Haptique
          <Switch
            checked={haptics}
            onCheckedChange={(next) => {
              setHapticsEnabled(next);
              window.dispatchEvent(new Event(HAPTICS_EVENT));
            }}
          />
        </label>
      </header>

      <nav
        aria-label="Sections"
        className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:-mx-8 sm:px-8"
      >
        {sections.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="shrink-0 rounded-full bg-bg-fill px-3.5 py-1.5 text-subhead font-medium text-text-secondary transition-[scale,background-color] duration-150 ease-out hover:bg-bg-fill-strong pressed:scale-[0.96]"
          >
            {label}
          </a>
        ))}
      </nav>

      <ColorsSection />
      <TypeSection />
      <ButtonsSection />
      <ControlsSection />
      <FieldsSection />
      <ListsSection />
      <MenusSection />
      <SheetsSection />
      <IslandSection />
      <DisplaySection />
      <PhoneSection />
    </div>
  );
}

/* ---- Couleurs ----------------------------------------------------------------- */

const colorGroups: { label: string; prefix: (name: string) => boolean }[] = [
  { label: "Surfaces", prefix: (n) => n.startsWith("bg-") },
  { label: "Texte", prefix: (n) => n.startsWith("text-") },
  { label: "Bordures", prefix: (n) => n.startsWith("border-") },
  { label: "Accent Ndop", prefix: (n) => n.startsWith("accent-") },
  { label: "États et marques", prefix: (n) => /^(success|warning|danger|gold|whatsapp)-/.test(n) },
];

function ColorsSection() {
  const names = Object.keys(colors.colors);
  return (
    <Section
      id="couleurs"
      title="Couleurs"
      rule={`${names.length} rôles, chacun mesuré en clair et en sombre : ${colors.pairs.length} paires de contraste vérifiées par bun run tokens. Les composants n'utilisent que ces rôles.`}
    >
      <div className="relative overflow-hidden rounded-2xl bg-accent-solid p-6 text-text-on-accent squircle sm:p-8">
        <NdopPattern opacity={0.22} className="text-white" />
        <div className="relative flex max-w-md flex-col gap-2">
          <p className="text-footnote font-semibold tracking-[0.06em] uppercase opacity-80">Indigo Ndop</p>
          <p className="text-title-1 text-balance">L'étoffe royale des Grassfields, en couleur de marque.</p>
          <p className="text-subhead opacity-85 text-pretty">
            Indigo réservé, ivoire kaolin, or bamoun pour les touches rares. Le vert reste à WhatsApp et au succès, le
            rouge au danger : aucune couleur ne porte deux sens.
          </p>
        </div>
      </div>
      {colorGroups.map((group) => (
        <Specimen
          key={group.label}
          label={group.label}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6"
        >
          {names.filter(group.prefix).map((name) => (
            <div key={name} className="flex flex-col gap-1.5">
              <span className="h-14 rounded-md shadow-border squircle" style={{ background: `var(--color-${name})` }} />
              <span className="truncate text-footnote font-medium">{name}</span>
            </div>
          ))}
        </Specimen>
      ))}
    </Section>
  );
}

/* ---- Typographie -------------------------------------------------------------- */

const typeRoles = [
  ["large-title", "Grand titre", "Pâtisserie Saint-Michel"],
  ["title-1", "Titre 1", "Vos pages"],
  ["title-2", "Titre 2", "Statistiques de la semaine"],
  ["title-3", "Titre 3", "Horaires d'ouverture"],
  ["headline", "Intertitre", "Publier la page"],
  ["body", "Corps", "Pains, gâteaux et commandes pour vos événements, à Akwa."],
  ["callout", "Accroche", "Écrivez-nous sur WhatsApp, on répond en moins d'une heure."],
  ["subhead", "Sous-titre", "Rue Joss, Douala · Ouvert jusqu'à 19 h 30"],
  ["footnote", "Note", "Mis à jour il y a 3 minutes"],
  ["caption", "Légende", "1 284 vues · 312 contacts"],
] as const;

function TypeSection() {
  return (
    <Section
      id="typographie"
      title="Typographie"
      rule="Mona Sans, une famille, dix rôles calqués sur Dynamic Type. Le corps fait 17 px : jamais de zoom forcé dans Safari sur un champ. Chiffres tabulaires sur toutes les valeurs qui changent."
    >
      <div className="flex flex-col divide-y divide-border-separator rounded-xl bg-bg-surface shadow-border squircle">
        {typeRoles.map(([role, label, sample]) => (
          <div key={role} className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
            <span className="text-footnote text-text-tertiary">
              {label} · <code className="font-mono">text-{role}</code>
            </span>
            <span className={cn(`text-${role}`, "text-balance")}>{sample}</span>
          </div>
        ))}
      </div>
      <Specimen label="Chiffres tabulaires">
        <span className="text-title-1 tabular">1&#8239;284</span>
        <span className="text-title-1 tabular">24,3&#8239;%</span>
        <span className="text-title-1 tabular">12&#8239;500&#8239;FCFA</span>
      </Specimen>
    </Section>
  );
}

/* ---- Boutons ------------------------------------------------------------------ */

function ButtonsSection() {
  const island = useIsland();
  const [loading, setLoading] = React.useState(false);
  return (
    <Section
      id="boutons"
      title="Boutons"
      rule="Capsules. Une seule action pleine par vue. Appuyez : le bouton se resserre à 0,96 en 150 ms, sans jamais bouger quand il est désactivé. Pendant une action, le libellé reste et l'indicateur s'ajoute à côté."
    >
      <Specimen label="Variantes">
        <Button variant="filled">Publier</Button>
        <Button variant="tinted">Aperçu</Button>
        <Button variant="gray">Annuler</Button>
        <Button variant="plain">En savoir plus</Button>
        <Button variant="danger">Supprimer</Button>
        <Button variant="whatsapp">WhatsApp</Button>
      </Specimen>
      <Specimen label="Tailles et icônes">
        <Button variant="filled" size="lg">
          <AddCircleIcon data-icon="start" />
          Nouvelle page
        </Button>
        <Button variant="tinted">
          <ShareIcon data-icon="start" />
          Partager
        </Button>
        <Button variant="gray" size="sm">
          <QrCodeIcon data-icon="start" />
          QR code
        </Button>
      </Specimen>
      <Specimen label="États">
        <Button
          variant="filled"
          loading={loading}
          loadingLabel="Publication…"
          onClick={() => {
            setLoading(true);
            window.setTimeout(() => {
              setLoading(false);
              island.success("Page publiée", "tiekmoi.com/b/saint-michel");
            }, 1600);
          }}
        >
          Publier
        </Button>
        <Button variant="filled" disabled>
          Désactivé
        </Button>
        <Button variant="gray" disabled>
          Désactivé
        </Button>
      </Specimen>
      <Specimen label="Boutons-icônes · zone tactile de 44 px">
        <IconButton aria-label="Partager" variant="gray">
          <ShareIcon />
        </IconButton>
        <IconButton aria-label="Copier le lien" variant="tinted">
          <CopyIcon />
        </IconButton>
        <IconButton aria-label="Nouvelle page" variant="filled">
          <AddCircleIcon />
        </IconButton>
        <IconButton aria-label="Modifier" variant="plain">
          <PenIcon />
        </IconButton>
        <div className="relative isolate grid size-24 place-items-center overflow-hidden rounded-xl bg-accent-solid squircle">
          <NdopPattern opacity={0.35} className="text-white" />
          <IconButton aria-label="Réglages" variant="material" size="lg">
            <SettingsIcon />
          </IconButton>
        </div>
      </Specimen>
      <Specimen label="Pleine largeur (mobile)">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Button variant="whatsapp" size="lg" block>
            Écrire sur WhatsApp
          </Button>
          <Button variant="gray" size="lg" block>
            <PhoneIcon data-icon="start" />
            Appeler
          </Button>
        </div>
      </Specimen>
    </Section>
  );
}

/* ---- Contrôles ---------------------------------------------------------------- */

function ControlsSection() {
  const [period, setPeriod] = React.useState("7");
  return (
    <Section
      id="controles"
      title="Contrôles"
      rule="Maintenez l'interrupteur : la pastille s'étire, comme sur iPhone. Chaque bascule joue un retour haptique « selection » sur Android et sur iPhone (iOS 18+)."
    >
      <Specimen label="Interrupteurs">
        <Switch defaultChecked aria-label="Page publiée" />
        <Switch aria-label="Recevoir les avis" />
        <Switch defaultChecked disabled aria-label="Désactivé, activé" />
        <Switch disabled aria-label="Désactivé" />
      </Specimen>
      <Specimen label="Cases à cocher">
        <label className="flex items-center gap-2.5 text-body">
          <Checkbox defaultChecked /> Livraison à domicile
        </label>
        <label className="flex items-center gap-2.5 text-body">
          <Checkbox /> Paiement Mobile Money
        </label>
        <label className="flex items-center gap-2.5 text-body">
          <Checkbox indeterminate /> Tous les jours
        </label>
        <label className="flex items-center gap-2.5 text-body opacity-100">
          <Checkbox disabled /> Indisponible
        </label>
      </Specimen>
      <Specimen label="Contrôle segmenté">
        <Segmented
          aria-label="Période"
          value={period}
          onValueChange={setPeriod}
          className="w-full max-w-sm"
          options={[
            { value: "7", label: "7 jours" },
            { value: "30", label: "30 jours" },
            { value: "90", label: "90 jours" },
          ]}
        />
        <Segmented
          aria-label="Affichage"
          defaultValue="grid"
          className="w-48"
          options={[
            { value: "grid", label: "Grille" },
            { value: "list", label: "Liste" },
          ]}
        />
      </Specimen>
      <Specimen label="Sélecteur">
        <Select
          aria-label="Catégorie"
          defaultValue="boulangerie"
          className="w-64"
          items={[
            { value: "boulangerie", label: "Boulangerie" },
            { value: "restaurant", label: "Restaurant" },
            { value: "coiffure", label: "Salon de coiffure" },
            { value: "boutique", label: "Boutique" },
            { value: "pharmacie", label: "Pharmacie" },
          ]}
        />
      </Specimen>
    </Section>
  );
}

/* ---- Champs ------------------------------------------------------------------- */

function FieldsSection() {
  return (
    <Section
      id="champs"
      title="Champs"
      rule="Libellé au-dessus, jamais de placeholder en guise de libellé. Le bouton « effacer » apparaît pendant la saisie. L'erreur arrive avec une icône et une phrase, pas seulement du rouge."
      className="grid gap-6 sm:grid-cols-2"
    >
      <Field>
        <FieldLabel>Nom de l'établissement</FieldLabel>
        <TextField defaultValue="Pâtisserie Saint-Michel" autoComplete="organization" />
      </Field>
      <Field>
        <FieldLabel>Numéro WhatsApp</FieldLabel>
        <TextField
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="6 77 12 34 56"
          leading={<span className="tabular">+237</span>}
        />
        <FieldDescription>Les clients vous écrivent directement depuis votre page.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Lien de la page</FieldLabel>
        <TextField
          defaultValue="admin"
          leading={<span className="text-text-tertiary">tiekmoi.com/b/</span>}
          spellCheck={false}
          aria-describedby="slug-error"
        />
        <FieldError match id="slug-error">
          Ce lien est réservé. Essayez « saint-michel ».
        </FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Domaine personnalisé</FieldLabel>
        <TextField defaultValue="saint-michel.cm" />
        <FieldDescription>Disponible avec une offre payante.</FieldDescription>
      </Field>
      <Field className="sm:col-span-2">
        <FieldLabel>Description</FieldLabel>
        <TextArea defaultValue="Pains, gâteaux d'anniversaire et commandes pour vos événements. Livraison à Akwa et Bonanjo." />
        <FieldDescription>
          Elle grandit avec le texte. 150 caractères au moins pour apparaître sur Google.
        </FieldDescription>
      </Field>
    </Section>
  );
}

/* ---- Listes ------------------------------------------------------------------- */

function ListsSection() {
  const island = useIsland();
  return (
    <Section
      id="listes"
      title="Listes"
      rule="Groupes en encart, comme les Réglages. Le séparateur part du texte, pas de l'icône. Une ligne pressée s'éclaire aussitôt et s'éteint en 300 ms au relâchement."
      className="grid gap-8 lg:grid-cols-2"
    >
      <div className="flex flex-col gap-8">
        <ListSection header="Page" footer="La page est visible par tous à l'adresse tiekmoi.com/b/saint-michel.">
          <ListItem
            leading={
              <ListIcon tone="success">
                <GlobalIcon />
              </ListIcon>
            }
            title="Page publiée"
            trailing={<Switch defaultChecked aria-label="Page publiée" />}
          />
          <ListItem
            render={<button type="button" />}
            onClick={() => island.info("Lien copié", "tiekmoi.com/b/saint-michel")}
            leading={
              <ListIcon tone="accent">
                <LinkIcon />
              </ListIcon>
            }
            title="Lien de la page"
            subtitle="tiekmoi.com/b/saint-michel"
            trailing={<CopyIcon className="size-5 text-text-tertiary" />}
          />
          <ListItem
            render={<a href="#listes" />}
            leading={
              <ListIcon tone="gold">
                <QrCodeIcon />
              </ListIcon>
            }
            title="QR code"
            detail="3 liens"
            chevron
          />
        </ListSection>
        <ListSection header="Établissement">
          <ListItem
            render={<a href="#listes" />}
            leading={
              <ListIcon tone="gray">
                <ShopIcon />
              </ListIcon>
            }
            title="Catégorie"
            detail="Boulangerie"
            chevron
          />
          <ListItem
            render={<a href="#listes" />}
            leading={
              <ListIcon tone="whatsapp">
                <PhoneIcon />
              </ListIcon>
            }
            title="Contacts"
            detail="2"
            chevron
          />
          <ListItem
            render={<a href="#listes" />}
            leading={
              <ListIcon tone="danger">
                <MapPointIcon />
              </ListIcon>
            }
            title="Adresse"
            subtitle="Rue Joss, Akwa, Douala"
            chevron
          />
          <ListItem
            render={<a href="#listes" />}
            leading={
              <ListIcon tone="warning">
                <ClockCircleIcon />
              </ListIcon>
            }
            title="Horaires"
            detail="Ouvert"
            chevron
          />
        </ListSection>
      </div>
      <div className="flex flex-col gap-8">
        <ListSection header="Sans icônes">
          <ListItem render={<a href="#listes" />} title="Langue" detail="Français" chevron />
          <ListItem render={<a href="#listes" />} title="Fuseau horaire" detail="Douala (UTC+1)" chevron />
          <ListItem title="Notifications" trailing={<Switch aria-label="Notifications" />} />
        </ListSection>
        <ListSection header="Équipe">
          <ListItem
            leading={<Avatar name="Pius Tuekam" size={32} />}
            title="Pius Tuekam"
            subtitle="Propriétaire"
            trailing={<Badge tone="accent">Vous</Badge>}
          />
          <ListItem
            leading={<Avatar name="Aïcha Mbarga" size={32} />}
            title="Aïcha Mbarga"
            subtitle="Éditrice"
            trailing={<Badge>En attente</Badge>}
          />
        </ListSection>
        <ListSection>
          <ListItem
            render={<button type="button" />}
            onClick={() => island.error("Action de démonstration")}
            title="Supprimer la page"
            destructive
          />
        </ListSection>
      </div>
    </Section>
  );
}

/* ---- Menus -------------------------------------------------------------------- */

function MenusSection() {
  const island = useIsland();
  const { holding, handlers } = useLongPress<HTMLButtonElement>(() =>
    island.success("Lien copié", "Maintenu 0,5 s · retour haptique « medium »"),
  );
  return (
    <Section
      id="menus"
      title="Menus"
      rule="Matière translucide, lignes de 44 px, groupes séparés par une bande. Les menus naissent du bouton qui les ouvre. L'appui long (Haptic Touch) resserre la cible, puis ouvre le menu avec un impact haptique ; clic droit et touche Menu y mènent aussi."
      className="grid gap-6 sm:grid-cols-3"
    >
      <Specimen label="Bouton « … »">
        <Menu>
          <MenuTrigger render={<Button variant="gray" />}>Actions</MenuTrigger>
          <MenuContent>
            <MenuItem icon={<PenIcon />}>Modifier</MenuItem>
            <MenuItem icon={<ShareIcon />}>Partager</MenuItem>
            <MenuItem icon={<CopyIcon />}>Dupliquer</MenuItem>
            <MenuGroupSeparator />
            <MenuItem icon={<TrashBinTrashIcon />} destructive>
              Supprimer
            </MenuItem>
          </MenuContent>
        </Menu>
      </Specimen>
      <Specimen label="Appui long sur une carte">
        <ContextMenu>
          <ContextMenuTrigger className="w-full">
            <div className="flex items-center gap-3 rounded-xl bg-bg-surface p-3 shadow-border squircle">
              <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-md bg-accent-solid text-white squircle">
                <NdopPattern opacity={0.4} />
                <ShopIcon className="relative size-6" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-headline">Saint-Michel</span>
                <span className="flex items-center gap-1.5 text-footnote text-text-secondary">
                  <StatusDot /> En ligne
                </span>
              </span>
            </div>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem icon={<PenIcon />}>Modifier</ContextMenuItem>
            <ContextMenuItem icon={<QrCodeIcon />}>Télécharger le QR</ContextMenuItem>
            <ContextMenuGroupSeparator />
            <ContextMenuItem icon={<TrashBinTrashIcon />} destructive>
              Supprimer
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Specimen>
      <Specimen label="Appui long, sans menu">
        <button
          type="button"
          {...handlers}
          data-holding={holding || undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl bg-bg-surface p-3 text-start shadow-border squircle select-none",
            "transition-[scale] duration-150 ease-out motion-safe:data-holding:scale-[0.96] motion-safe:data-holding:duration-500",
          )}
        >
          <LinkIcon className="size-6 shrink-0 text-accent-text" />
          <span className="flex flex-col">
            <span className="text-headline">Maintenez pour copier</span>
            <span className="text-footnote text-text-secondary">ou Maj + F10 au clavier</span>
          </span>
        </button>
      </Specimen>
    </Section>
  );
}

/* ---- Feuilles et alertes ------------------------------------------------------ */

function SheetsSection() {
  const island = useIsland();
  return (
    <Section
      id="feuilles"
      title="Feuilles et alertes"
      rule="La feuille monte avec la courbe iOS en 450 ms ; la page recule derrière elle. On la ferme en la glissant vers le bas : la vitesse du doigt décide de la durée. Les alertes, elles, restent rares : un titre, une phrase, deux verbes."
    >
      <Specimen label="Feuille avec en-tête HIG">
        <Sheet>
          <SheetTrigger render={<Button variant="filled" />}>Modifier les horaires</SheetTrigger>
          <SheetContent>
            <SheetHeader
              title="Horaires"
              description="Saint-Michel"
              leading={<SheetClose render={<Button variant="plain" size="sm" />}>Annuler</SheetClose>}
              trailing={
                <SheetClose
                  render={<Button variant="plain" size="sm" className="font-bold" />}
                  onClick={() => island.success("Horaires enregistrés")}
                >
                  OK
                </SheetClose>
              }
            />
            <div className="flex flex-col gap-6 p-4 pb-6">
              <ListSection header="Semaine">
                {["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"].map((day) => (
                  <ListItem
                    key={day}
                    title={day}
                    detail="06:30 – 19:30"
                    trailing={<Switch defaultChecked aria-label={`Ouvert le ${day}`} />}
                  />
                ))}
              </ListSection>
              <ListSection
                header="Week-end"
                footer="Le statut « Ouvert maintenant » se calcule dans le fuseau du visiteur."
              >
                <ListItem
                  title="Samedi"
                  detail="07:00 – 14:00"
                  trailing={<Switch defaultChecked aria-label="Ouvert le samedi" />}
                />
                <ListItem title="Dimanche" detail="Fermé" trailing={<Switch aria-label="Ouvert le dimanche" />} />
              </ListSection>
            </div>
          </SheetContent>
        </Sheet>
      </Specimen>
      <Specimen label="Alerte destructive">
        <Alert>
          <AlertTrigger render={<Button variant="danger" />}>Supprimer la page</AlertTrigger>
          <AlertContent
            title="Supprimer « Saint-Michel » ?"
            description="La page disparaît tout de suite. Vous pouvez la restaurer pendant 30 jours."
            actionLabel="Supprimer"
            destructive
          />
        </Alert>
      </Specimen>
    </Section>
  );
}

/* ---- Île ---------------------------------------------------------------------- */

function IslandSection() {
  const island = useIsland();
  return (
    <Section
      id="ile"
      title="Île"
      rule="Les notifications prennent la forme de la Dynamic Island : elles naissent en haut, s'étirent jusqu'à leur contenu et se chassent vers le haut. Une notification qui porte une action reste jusqu'à ce qu'on la ferme."
    >
      <Specimen label="Types">
        <Button variant="tinted" onClick={() => island.success("Page publiée", "tiekmoi.com/b/saint-michel")}>
          Succès
        </Button>
        <Button variant="tinted" onClick={() => island.error("Connexion perdue", "Vos modifications sont gardées")}>
          Erreur
        </Button>
        <Button variant="tinted" onClick={() => island.info("Lien copié")}>
          Info
        </Button>
        <Button
          variant="tinted"
          onClick={() =>
            island.show({
              title: "Page supprimée",
              description: "Saint-Michel",
              type: "info",
              action: { label: "Annuler", onClick: () => island.success("Page restaurée") },
            })
          }
        >
          Avec action
        </Button>
        <Button
          variant="tinted"
          onClick={() =>
            void island
              .track(new Promise((resolve) => window.setTimeout(resolve, 1800)), {
                loading: "Envoi de l'image…",
                success: "Image ajoutée à la galerie",
                error: "L'envoi a échoué",
              })
              .catch(() => undefined)
          }
        >
          En cours puis succès
        </Button>
      </Specimen>
    </Section>
  );
}

/* ---- Affichage ---------------------------------------------------------------- */

function DisplaySection() {
  const [progress, setProgress] = React.useState(36);
  return (
    <Section id="affichage" title="Affichage" className="grid gap-8 sm:grid-cols-2">
      <Specimen label="Badges et statuts">
        <Badge tone="success">
          <StatusDot /> En ligne
        </Badge>
        <Badge>Brouillon</Badge>
        <Badge tone="accent">Nouveau</Badge>
        <Badge tone="warning">Quota à 90 %</Badge>
        <Badge tone="danger">Suspendue</Badge>
        <Badge tone="gold">
          <StarIcon /> 4,8
        </Badge>
      </Specimen>
      <Specimen label="Avatars">
        <Avatar name="Pius Tuekam" size={48} />
        <Avatar name="Aïcha Mbarga" size={48} />
        <Avatar name="Jean-Paul Ndongo" size={48} />
        <Avatar name="Brenda Fon" size={48} />
        <Avatar name="Salif" size={48} />
      </Specimen>
      <Specimen label="Chargement" className="flex-col items-stretch">
        <div className="flex items-center gap-3 rounded-xl bg-bg-surface p-3 shadow-border squircle">
          <Skeleton className="size-12 rounded-md" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
        <div className="flex items-center gap-3 text-subhead text-text-secondary">
          <Spinner /> Chargement des statistiques…
        </div>
      </Specimen>
      <Specimen label="Progression et stockage" className="flex-col items-stretch">
        <div className="flex items-center gap-3">
          <Progress value={progress} label="Envoi de l'image" className="flex-1" />
          <Button variant="gray" size="sm" onClick={() => setProgress((p) => (p >= 100 ? 8 : Math.min(100, p + 23)))}>
            Avancer
          </Button>
        </div>
        <StorageMeter
          label="Stockage utilisé"
          max={250}
          segments={[
            { label: "Galerie · 96 Mo", value: 96, tone: "accent" },
            { label: "Logos · 18 Mo", value: 18, tone: "gold" },
            { label: "QR codes · 6 Mo", value: 6, tone: "success" },
          ]}
        />
        <p className="text-footnote text-text-secondary tabular">120 Mo sur 250 Mo</p>
      </Specimen>
    </Section>
  );
}

/* ---- iPhone ------------------------------------------------------------------- */

function PhoneSection() {
  const [tab, setTab] = React.useState("home");
  return (
    <Section
      id="iphone"
      title="iPhone"
      rule="Le cadre sert à l'aperçu en direct dans l'éditeur. Faites défiler l'écran : le grand titre se replie dans la barre, qui devient translucide. La barre d'onglets flotte en capsule ; sa pastille glisse d'un onglet à l'autre."
      className="flex-row flex-wrap items-start justify-center gap-10"
    >
      <PhoneFrame>
        <div className="relative min-h-full pb-28">
          <NavBar
            title="Vos pages"
            trailing={
              <IconButton aria-label="Nouvelle page" variant="plain" size="lg">
                <AddCircleIcon />
              </IconButton>
            }
          />
          <div className="flex flex-col gap-6 px-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                ["1 284", "Vues"],
                ["312", "Contacts"],
                ["24,3 %", "Taux"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-md bg-bg-surface p-3 shadow-border squircle">
                  <p className="text-title-3 tabular">{value}</p>
                  <p className="text-caption text-text-secondary">{label}</p>
                </div>
              ))}
            </div>
            <ListSection header="Pages">
              {["Saint-Michel · Akwa", "Saint-Michel · Bonapriso", "Le Glacier du Wouri"].map((name, i) => (
                <ListItem
                  key={name}
                  render={<a href="#iphone" />}
                  leading={
                    <ListIcon tone={i === 2 ? "gold" : "accent"}>
                      <ShopIcon />
                    </ListIcon>
                  }
                  title={name}
                  subtitle={i === 2 ? "Brouillon" : "En ligne"}
                  chevron
                />
              ))}
            </ListSection>
            <ListSection header="Cette semaine">
              <ListItem
                leading={
                  <ListIcon tone="whatsapp">
                    <PhoneIcon />
                  </ListIcon>
                }
                title="Clics WhatsApp"
                detail="184"
              />
              <ListItem
                leading={
                  <ListIcon tone="warning">
                    <MapPointIcon />
                  </ListIcon>
                }
                title="Itinéraires"
                detail="61"
              />
              <ListItem
                leading={
                  <ListIcon tone="gold">
                    <QrCodeIcon />
                  </ListIcon>
                }
                title="Scans QR"
                detail="97"
              />
              <ListItem
                leading={
                  <ListIcon tone="gray">
                    <GalleryIcon />
                  </ListIcon>
                }
                title="Photos vues"
                detail="402"
              />
              <ListItem
                leading={
                  <ListIcon tone="danger">
                    <BellIcon />
                  </ListIcon>
                }
                title="Avis reçus"
                detail="9"
              />
            </ListSection>
          </div>
          <div className="sticky bottom-3 flex justify-center px-4">
            <TabBar
              aria-label="Navigation principale"
              value={tab}
              onValueChange={setTab}
              tabs={[
                { value: "home", label: "Accueil", icon: <Home2Icon />, activeIcon: <Home2BoldIcon /> },
                { value: "stats", label: "Stats", icon: <Chart2Icon />, activeIcon: <Chart2BoldIcon /> },
                { value: "qr", label: "Partager", icon: <QrCodeIcon />, activeIcon: <QrCodeBoldIcon /> },
                { value: "settings", label: "Réglages", icon: <SettingsIcon />, activeIcon: <SettingsBoldIcon /> },
              ]}
            />
          </div>
        </div>
      </PhoneFrame>
      <PhoneFrame>
        <div className="relative">
          <div className="relative h-44 overflow-hidden bg-accent-solid">
            <NdopPattern opacity={0.3} className="text-white" />
          </div>
          <div className="relative -mt-10 flex flex-col gap-4 px-4 pb-8">
            <span className="grid size-20 place-items-center rounded-[22px] bg-bg-surface text-title-1 text-accent-text shadow-raised squircle">
              SM
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-footnote font-semibold tracking-[0.05em] text-accent-text uppercase">
                Boulangerie · Akwa
              </p>
              <p className="text-title-1 text-balance">Pâtisserie Saint-Michel</p>
              <p className="flex items-center gap-1.5 text-subhead font-medium text-success-text">
                <StatusDot /> Ouvert jusqu'à 19 h 30
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="whatsapp" block>
                WhatsApp
              </Button>
              <Button variant="gray" block>
                <PhoneIcon data-icon="start" />
                Appeler
              </Button>
            </div>
            <p className="text-body text-pretty">
              Pains, gâteaux d'anniversaire et commandes pour vos événements. On répond en moins d'une heure.
            </p>
            <ListSection>
              <ListItem
                render={<a href="#iphone" />}
                leading={
                  <ListIcon tone="danger">
                    <MapPointIcon />
                  </ListIcon>
                }
                title="Rue Joss, Akwa"
                subtitle="Itinéraire"
                chevron
              />
              <ListItem
                render={<a href="#iphone" />}
                leading={
                  <ListIcon tone="warning">
                    <ClockCircleIcon />
                  </ListIcon>
                }
                title="Horaires"
                detail="06:30 – 19:30"
                chevron
              />
            </ListSection>
          </div>
        </div>
      </PhoneFrame>
    </Section>
  );
}
