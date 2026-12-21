# 08 — UI Kit

## 1. Choix

| Besoin | Choix | Statut | Pourquoi |
|---|---|---|---|
| Primitives | **Base UI** (`@base-ui/react`, v1.10 au 2026-12-21) | **Décidé** | Choix du propriétaire. Primitives sans style, accessibles, avec `Field`, `Form`, `Meter`, `Toast`, `Combobox` intégrés |
| Composants stylés | Composants maison dans `components/ui/`, structure inspirée de shadcn/ui dans sa variante Base UI | Proposé, **à vérifier** : registre shadcn Base UI au moment de l'installation | Code possédé par le projet, Tailwind v4 natif |
| Une seule bibliothèque de primitives | Aucun paquet `@radix-ui/*`, ni de composant qui en dépend (`vaul`, `cmdk`…) | **Décidé** | Deux systèmes de focus, de portails et de styles ne cohabitent pas |
| Icônes d'interface | lucide-react | Proposé | Optimisé par défaut par vinext |
| Icônes de marques | simple-icons | Proposé | Réseaux sociaux (lucide n'a pas de logos de marques) |
| Notifications | `Toast` de Base UI | Proposé | Évite une dépendance de plus (sonner en repli) |
| Graphiques | Recharts | Proposé | Îlots client, données passées en props depuis un RSC |
| Tiroir mobile | `Dialog` de Base UI stylé en feuille du bas | Proposé | Remplace `vaul`, qui dépend de Radix |
| Glisser-déposer | dnd-kit | Proposé | Ordre de la galerie |
| QR code | `qrcode` (JS pur) | Proposé | Déjà dans Sociolink, compatible Workers |
| Formulaires | Server Actions + `useActionState` + Zod, rendus avec `Form` / `Field` de Base UI | Proposé | Erreurs serveur affichées par champ, un seul schéma serveur et client |
| Polices | Inter + Inter Tight, **auto-hébergées** (`next/font/local`) | Proposé | vinext charge `next/font/google` depuis le CDN de Google : requête tierce à éviter (vie privée) |
| Thème clair/sombre | Variables CSS + classe sur `<html>` (`ThemeProvider` client) | Proposé | Pages publiques : `prefers-color-scheme` seul, sans JS |

Chaque dépendance ci-dessus demande l'accord du propriétaire avant installation (`AGENTS.md`).
Ajouter `@base-ui/react` à `experimental.optimizePackageImports` dans `next.config.ts` : la
liste par défaut de vinext (`plugins/optimize-imports.js`) contient `radix-ui`, `lucide-react`
et `recharts`, mais pas Base UI.

Points d'attention pour les agents :

- Base UI compose avec la prop **`render`** (`<Dialog.Trigger render={<Button />} />`), pas
  avec `asChild` comme Radix. Les exemples shadcn écrits pour Radix ne se copient pas tels quels.
- Les états sont exposés en attributs `data-*` (`data-open`, `data-disabled`…), à cibler avec
  les variantes Tailwind (`data-[open]:…`).
- Les composants Base UI sont des composants client : les envelopper dans `components/ui/`
  et ne les utiliser que dans des feuilles de l'arbre.

## 1 bis. Formes iOS 26/27, sans Liquid Glass (D-021)

| Élément | Forme |
|---|---|
| Boutons | Capsules, échelle 32 / 36 / 40 / 44 / 48 px relevée sur interfaces.dev ; l'action pleine a du relief (dégradé léger, reflet, anneau) ; les autres sont des surfaces cerclées |
| Interrupteur | Piste de 64 × 28, pastille en capsule de 38 × 24 qui grossit à l'appui |
| Segmenté, sélecteur, champs d'une ligne | Capsules |
| Listes | Groupes en encart au rayon 26, lignes de 52 px, séparateur aligné sur le texte |
| Menus | Rayon 26, lignes de 48 px, icône en tête |
| Feuilles | Flottantes à 8 px des bords, rayon 38 ; en-tête avec boutons ronds × et ✓ |
| Barre de navigation | Pas de fond plein : boutons en disques de 44 px, bord de défilement flou qui s'efface |
| Barre d'onglets | Capsule flottante, pastille qui glisse vers l'onglet actif |
| Matière | Flou givré simple (`material-*`), jamais de réfraction ni de reflet de verre |

## 1 ter. Touches Ndop (D-022)

Le ndop n'est jamais un fond plein. On en pose des touches, à des endroits précis, à la manière des annotations dessinées de uizze.com :

| Composant | Où |
|---|---|
| `NdopTexture` | Coin de page, de carte ou de couverture : teinte et grain de sable mats, quelques motifs, effacés vers l'intérieur |
| `NdopJunction` | Entre deux sections ou deux chiffres |
| `NdopArrow`, `NdopEncircle`, `NdopUnderline` | Pour désigner un contrôle, entourer un chiffre ou souligner un mot |
| `NdopStamp` | Un motif seul, près d'un titre |

Le trait est cousu (pointillé à bouts ronds). Les 9 motifs et leur correspondance avec de vrais ndop sont dans [`../ui-kit/rapport.md`](../ui-kit/rapport.md).

## 2. Tokens

Définis une fois dans `app/globals.css` (`@theme` de Tailwind v4) :

| Famille | Valeurs |
|---|---|
| Espacements | 4, 8, 12, 16, 20, 24, 32 px (validé par le design Sociolink) |
| Rayons | 8 (champ), 12 (carte), 20 (feuille), plein (pastille) |
| Couleurs | Échelle neutre, `--primary` tiekmoi, sémantiques `success`, `warning`, `danger`, `info` |
| Accent de page | `--accent` injecté par `b/[slug]/layout.tsx` ; `--accent-ink` calculé (contraste) côté serveur |
| Typographie | Titres Inter Tight, texte Inter ; échelle `xs` à `4xl` |
| Mouvement | 150 ms (pression), 250 ms (transition) ; tout désactivé si `prefers-reduced-motion` |
| Cibles tactiles | 44 px minimum |

## 3. Inventaire

### 3.1 Composants de base (`components/ui`)

Chaque composant enveloppe une primitive Base UI et lui applique les tokens.

| Composant tiekmoi | Primitive Base UI |
|---|---|
| Button, IconButton | `Button` (élément natif stylé) |
| Input, Textarea, NumberInput | `Input`, `NumberField` |
| FormField, Fieldset, Form | `Field`, `Fieldset`, `Form` |
| Select, Combobox, Autocomplete | `Select`, `Combobox`, `Autocomplete` |
| Checkbox, RadioGroup, Switch, Toggle, ToggleGroup | `Checkbox`, `Radio`, `Switch`, `Toggle`, `ToggleGroup` |
| Dialog, AlertDialog, BottomSheet | `Dialog`, `AlertDialog` |
| Popover, Tooltip, HoverCard | `Popover`, `Tooltip`, `PreviewCard` |
| DropdownMenu, ContextMenu | `Menu`, `ContextMenu` |
| Tabs, NavigationMenu, Accordion | `Tabs`, `NavigationMenu`, `Accordion` |
| Toaster | `Toast` |
| Avatar, Separator, ScrollArea | `Avatar`, `Separator`, `ScrollArea` |
| Progress, Meter (quota de stockage) | `Progress`, `Meter` |
| Slider (taille du logo sur le QR) | `Slider` |
| Card, Badge, Skeleton, Table, Breadcrumb, Pagination | HTML + Tailwind (pas de primitive nécessaire) |
| Chart | Recharts, thème branché sur les tokens |
| CommandPalette (console opérateur) | `Combobox` dans un `Dialog` |

### 3.2 Coquilles (`components/layout`)

| Composant | Rendu | Utilisé par |
|---|---|---|
| `MarketingShell` | RSC | `(marketing)/layout.tsx` |
| `AuthCard` | RSC | `(auth)/layout.tsx` |
| `PublicShell` | RSC | `b/[slug]/layout.tsx` |
| `MobileDock` | client | Page publique |
| `AppShell` (`Sidebar`, `Topbar`) | RSC + îlots client | `(dashboard)/app/layout.tsx` |
| `WorkspaceSwitcher`, `UserMenu` | client | `Topbar` |
| `OpsShell` | RSC | `(ops)/admin/layout.tsx` |
| `PhonePreview` | client | Éditeur (aperçu en direct du brouillon) |
| `NavLink` | client | Lien + `useLinkStatus` (indicateur discret, délai de 150 ms) |

### 3.3 Composants métier (`features/*/components`)

| Module | Composants |
|---|---|
| Pages (public) | `PublicHero`, `OpenNow` (client), `ActionBar`, `TrackedLink` (client), `HoursTable`, `Gallery`, `PhotoDialog` (client), `MapEmbed`, `SocialLinks`, `ViewBeacon` (client), `ReportForm` (client) |
| Pages (éditeur) | `PageCard`, `EditorTabs`, `ContentForm`, `AppearanceForm` (accent, logo, bannière), `HoursEditor`, `GalleryManager` (dnd-kit), `PublishButton`, `SlugField` (disponibilité en direct) |
| Médias | `ImageUploader` (contrôle de taille et de type côté client), `MediaLibrary`, `StorageMeter` |
| Partage | `QrDesigner`, `QrDownload` (PNG/SVG), `ShortLinkTable`, `UtmBuilder` |
| Analytics | `KpiCard`, `RangePicker`, `TrafficChart`, `ActionsBreakdown`, `SourcesTable`, `HeatmapWeek` |
| Espaces | `MemberTable`, `InviteDialog`, `RoleSelect`, `TransferDialog`, `PlanUsage` |
| Compte | `SessionList` (révocation), `PasswordForm`, `TwoFactorSetup` |
| Modération | `ReportQueue`, `ReportDetail`, `SuspendDialog`, `AuditTable`, `FlagToggle` |

## 4. Règles

1. **Server Component par défaut.** `"use client"` seulement sur les feuilles qui ont besoin
   d'état, d'événements ou d'API navigateur. Un composant client reçoit des données
   sérialisables, jamais une fonction du DAL.
2. **`components/ui` ne connaît pas le métier** : aucune requête, aucune permission, aucun
   texte produit codé en dur.
3. **Masquer selon le rôle n'est pas autoriser** : l'interface lit les permissions du
   `WorkspaceProvider`, le serveur les vérifie de nouveau (04).
4. **Pas d'emoji comme icône** dans l'interface (règle héritée du design Sociolink).
5. **Accessibilité** : primitives Base UI, focus visible, contraste AA (y compris sur
   `--accent`), libellés sur tous les boutons-icônes.
6. **Budget JS de la page publique** : 60 Ko gzip maximum hors React, contrôlé en CI (09).
7. **Catalogue** : une page interne `/admin/kit` (opérateurs seulement) affiche chaque
   composant dans ses états. Storybook est hors lancement.
