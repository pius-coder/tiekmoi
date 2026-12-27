# 08 — UI Kit

## 1. Choix

| Besoin | Choix | Statut | Pourquoi |
|---|---|---|---|
| Primitives | **Base UI** (`@base-ui/react`, v1.10.0) | **Décidé, en place** | D-009. Primitives sans style, accessibles, composées via `render` |
| Composants stylés | Composants maison dans `src/components/ui/`, formes iOS 26/27 sans Liquid Glass, direction Ndop | **Décidé, en place** | D-020 à D-022. Code possédé par le projet, Tailwind v4 natif, CVA (`class-variance-authority`) |
| Une seule bibliothèque de primitives | Aucun paquet `@radix-ui/*`, ni de composant qui en dépend (`vaul`, `cmdk`…) | **Décidé, en place** | Vérifié par `check:arch` et `tests/kit-rules.test.ts` |
| Icônes d'interface | **Solar Icons** (`@solar-icons/react`, Linear par défaut, Bold actif) | **Décidé, en place** | D-020 (remplace `lucide-react`) |
| Icônes de marques | simple-icons | Proposé | Réseaux sociaux (phase pages clients) |
| Notifications | `Island` (`src/components/ui/island.tsx`) ; `Toast` Base UI en complément si besoin | **En place** (`Island`) | Notifications flottantes inspirées d'iOS, persistantes si elles portent une action |
| Graphiques | Recharts | Proposé | Îlots client, données passées en props depuis un RSC |
| Tiroir mobile / feuilles | `Sheet` (`src/components/ui/sheet.tsx` sur `Dialog` Base UI, feuille flottante à 8 px des bords) | **En place** | Remplace `vaul` (qui dépend de Radix) |
| Glisser-déposer | dnd-kit | Proposé | Ordre de la galerie |
| QR code | `qrcode` (JS pur) | **En place** | Déjà dans Sociolink, compatible Workers |
| Formulaires | Server Actions + `useActionState` + Zod, rendus avec `Field` / `Form` Base UI | **En place** (`field.tsx`) / Proposé (Server Actions + Zod) | Erreurs serveur affichées par champ, un seul schéma serveur et client |
| Polices | **Mona Sans** (`@fontsource-variable/mona-sans`, axe de graisse seul, auto-hébergée) | **Décidé, en place** | D-020 (remplace Inter + Inter Tight) ; aucune requête tierce |
| Thème clair/sombre | `light-dark()` + `data-theme` sur `<html>` (`UIProvider` via `useSyncExternalStore` + script anti-flash dans `app/layout.tsx`) | **En place** | Zéro flash au chargement, respect de `prefers-color-scheme` sans état global par requête |
| Preuves & tests | Vitest + Testing Library (`happy-dom`), `tests/kit-rules.test.ts`, contrastes WCAG (`bun run tokens --check`) | **Décidé, en place** | D-023 ; exécutés dans `bun run check` et la CI |

Chaque nouvelle dépendance ci-dessus demande l'accord du propriétaire avant installation (`AGENTS.md`).
Option d'optimisation à tester : ajouter `@base-ui/react` et `@solar-icons/react` à
`experimental.optimizePackageImports` dans `next.config.ts` (la liste par défaut de vinext
ne les inclut pas encore).

Points d'attention pour les agents (voir aussi `src/components/ui/AGENTS.md`) :

- Base UI compose avec la prop **`render`** (`<Dialog.Trigger render={<Button />} />`), pas
  avec `asChild` comme Radix. Les exemples shadcn écrits pour Radix ne se copient pas tels quels.
- Les états sont exposés en attributs `data-*` (`data-open`, `data-disabled`…), à cibler avec
  les variantes Tailwind (`data-[open]:…`).
- Les composants Base UI sont des composants client : les envelopper dans `src/components/ui/`
  et ne les utiliser que dans des feuilles de l'arbre. Garder les helpers `cva` purs
  (`src/components/ui/button-variants.ts`) hors des fichiers `"use client"` pour que les coquilles
  RSC (`MarketingHeader`, page d'accueil) restent sans JS.
- Respecter React 19 + `oxlint` : `useSyncExternalStore` (jamais de `setState` synchrone
  dans `useEffect`), mise à jour des refs dans `useEffect`, `appendChild` au lieu de
  `Element.append` (masqué par `HTMLRewriter`, D-027), `<output>` au lieu de `<span role="status">`.
- Touches Ndop : composants purs sans hooks (compatibles RSC) avec IDs SVG déterministes
  uniques (`ndop-...`) ; `@solar-icons/react` réutilise des IDs `clipPath` statiques.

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

## 2. Tokens (en place)

Source unique pour les couleurs : `src/design/colors.json` → `bun run tokens` génère
`src/styles/tokens.css` (ignoré par `.prettierignore`, ne jamais l'éditer à la main) et
vérifie les 42 couleurs dans sRGB ainsi que 70 paires de contraste WCAG (`bun run tokens --check`).
Les autres tokens vivent dans `src/styles/globals.css` (`@theme` Tailwind v4).

| Famille | Valeurs |
|---|---|
| Rôles de couleur (D-038) | Neutres à la teinte 263 du clair au sombre, 85 % de l'interface. `accent-*` : l'action et l'état actif, rien d'autre. `gold` : la couture (soulignement, cercle). `decor`, `decor-strong` : motifs Ndop, flèches, barres au repos. `panel` + `text-on-panel` : grands aplats indigo profond. `paper` + `text-on-paper` : QR, reçu, auvent. `chat-out` : bulle envoyée. Aucune couleur OKLCH dans une classe (testé). |
| Couleurs (`src/design/colors.json`) | OKLCH `light-dark()` : neutres clairs gris iOS froid (teinte 263, jamais beige/ivoire), indigo Ndop (`accent-*`), or Bamoun (`gold-*`), sémantiques `success`, `warning`, `danger`, `whatsapp`. Aucune couleur brute Tailwind autorisée (`tests/kit-rules.test.ts`). |
| Accent de page | `--accent` injecté par `b/[slug]/layout.tsx` ; `--accent-ink` calculé (contraste) côté serveur (phase pages clients) |
| Typographie (`src/styles/globals.css`) | **Mona Sans Variable**, rôles Dynamic Type (`display`, `large-title`, `title-1..3`, `headline`, `body` à 17 px pour éviter le zoom iOS, `callout`, `subhead`, `footnote`, `caption`) |
| Rayons concentriques | `xs` 6, `sm` 10, `md` 14, `lg` 20, `xl` 26 (listes/menus), `2xl` 34, feuilles 38 px, capsules `rounded-full` (jamais `squircle` sur `rounded-full`) |
| Ombres & matières | `--shadow-border`, `--shadow-border-hover`, `--shadow-raised`, `--shadow-thumb`, flou givré simple `material-*` (jamais Liquid Glass) |
| Mouvement | `--ease-spring` (`cubic-bezier(0.2, 0, 0, 1)`), `--ease-sheet` (`cubic-bezier(0.32, 0.72, 0, 1)`), jamais `transition-all` ; réduit si `prefers-reduced-motion` |
| Cibles tactiles | 44 px minimum (lignes de liste 52 px, menus 48 px, boutons 32 à 48 px) |

## 3. Inventaire

### 3.1 Composants de base (`src/components/ui`)

Chaque composant interactif enveloppe une primitive Base UI et applique les tokens.

**En place** (prouvés par leurs tests Vitest et par `tests/kit-rules.test.ts`, qui couvre tout le JSX de `src/` et `app/`, rapport dans [`../ui-kit/rapport.md`](../ui-kit/rapport.md)) :

| Fichier `src/components/ui/` | Composants | Base |
|---|---|---|
| `button.tsx`, `button-variants.ts` | `Button`, `IconButton`, `HoldButton`, `buttonVariants` (RSC-safe) | Base UI `Button` + CVA |
| `switch.tsx`, `checkbox.tsx`, `segmented.tsx` | `Switch`, `Checkbox`, `Segmented` | Base UI `Switch`, `Checkbox`, `Tabs` |
| `field.tsx` | `TextField`, `TextArea`, `Select`, `Field` | Base UI `Field`, `Input`, `Select` |
| `popover-menu.tsx`, `alert.tsx`, `sheet.tsx` | `Menu`, `ContextMenu`, `Alert`, `Sheet` | Base UI `Menu`, `ContextMenu`, `AlertDialog`, `Dialog` |
| `accordion.tsx` | `Accordion` | Base UI `Accordion` |
| `island.tsx` | `Island` (notifications flottantes) | Base UI / client |
| `list.tsx`, `shell.tsx`, `display.tsx`, `spinner.tsx` | `ListGroup`, `ListRow`, `Shell`, `Cell`, `Badge`, `Avatar`, `Progress`, `Meter`, `Spinner` (`<output>`) | HTML + Tailwind / Base UI `Avatar`, `Progress`, `Meter` |
| `chrome.tsx` | `NavBar`, `TabBar`, `PhoneFrame` (iPhone 16 Pro à l'échelle ; `viewport={393}` compose l'écran à la taille iOS puis le réduit, largeur par `--phone-w` ; `island`, `statusBarClassName`), `PhoneLens` | HTML + Tailwind + `material-*` |
| `ndop.tsx` | `NdopTexture`, `NdopJunction`, `NdopArrow`, `NdopEncircle`, `NdopUnderline`, `NdopStamp`, `NdopMotifGlyph` | SVG pur (RSC-safe, mat) |
| `provider.tsx`, `use-long-press.ts` | `UIProvider` (`useSyncExternalStore` + `tiekmoi:theme`/`tiekmoi:haptics`), `useLongPress` | React 19 + `src/lib/haptics.ts` |

**Prévus pour les phases suivantes** : `NumberInput`, `Combobox`, `Autocomplete`, `RadioGroup`, `ToggleGroup`, `Tooltip`, `Popover`, `ScrollArea`, `Slider`, `Table`, `Breadcrumb`, `Pagination`, `Chart` (Recharts), `CommandPalette` (`Combobox` + `Dialog`).

### 3.2 Coquilles (`src/components/layout`)

| Composant | Rendu | Statut | Utilisé par |
|---|---|---|---|
| `MarketingShell` (`marketing-shell.tsx`) | RSC | **En place** | `(marketing)/layout.tsx` |
| `AuthCard` | RSC | Proposé (aujourd'hui `ComingSoonPage`, `src/features/waitlist`) | `(auth)/layout.tsx` |
| `PublicShell` | RSC | Proposé | `b/[slug]/layout.tsx` |
| `TopBar`, `OrderDock` (`src/features/public-page`) | client | **En place** : nom replié, contact, QR, partage en haut ; commande en cours en bas | Page publique |
| `AppShell` (`Sidebar`, `Topbar`) | RSC + îlots client | Proposé | `(dashboard)/app/layout.tsx` |
| `WorkspaceSwitcher`, `UserMenu` | client | Proposé | `Topbar` |
| `OpsShell` | RSC | Proposé | `(ops)/admin/layout.tsx` |
| `PhonePreview` | client | Proposé | Éditeur (aperçu en direct du brouillon) |
| `NavLink` | client | Proposé | Lien + `useLinkStatus` (indicateur discret, délai de 150 ms) |

### 3.3 Composants métier (`src/features/*/components`)

| Module | Composants |
|---|---|
| Pages (public), **en place** (`src/features/public-page/components/`) | `PublicPageView` (une implémentation pour `/b/[slug]` et le téléphone de l'accueil, `embedded`), trois styles `DesignDevanture`, `DesignComptoir`, `DesignQuartier`, `PageTabs` (onglets balayables, ancre, clavier), `LightboxProvider` + `PhotoThumb` (visionneuse, transition partagée), `OrderProvider`, `OrderStepper`, `OrderButton`, `OrderDock` (commande composée), `LiveLine`, `LiveRing`, `WeekBand`, `HangingSign` (statut vivant), `LandmarkPlan` (repères), `PaymentLogos`, `TopBar` (nom replié, contact, QR, partage), `FlipCard`, `DialTile`, `QrMini`, `Awning` |
| Pages (public), à venir | `TrackedLink` (client), `ViewBeacon` (client), `ReportForm` (client) |
| Pages (éditeur) | `PageCard`, `EditorTabs`, `ContentForm`, `AppearanceForm` (accent, logo, bannière), `HoursEditor`, `GalleryManager` (dnd-kit), `PublishButton`, `SlugField` (disponibilité en direct) |
| Médias | `ImageUploader` (contrôle de taille et de type côté client), `MediaLibrary`, `StorageMeter` |
| Partage | `QrDesigner`, `QrDownload` (PNG/SVG), `ShortLinkTable`, `UtmBuilder` |
| Analytics | `KpiCard`, `RangePicker`, `TrafficChart`, `ActionsBreakdown`, `SourcesTable`, `HeatmapWeek` |
| Espaces | `MemberTable`, `InviteDialog`, `RoleSelect`, `TransferDialog`, `PlanUsage` |
| Compte | `SessionList` (révocation), `PasswordForm`, `TwoFactorSetup` |
| Modération | `ReportQueue`, `ReportDetail`, `SuspendDialog`, `AuditTable`, `FlagToggle` |

### 3.4 Déjà construits dans `src/features/` (à réutiliser)

| Dossier | Ce qu'on y trouve |
|---|---|
| `src/features/public-page/` | `buildPageModel` (liens filtrés RG-12 et RG-24, thème), `PublicPageView` et trois styles (voir 3.3), `QrSheet`, vCard, JSON-LD, seuil d'indexation |
| `src/features/errors/` | `ErrorScreen` (enseigne suspendue, mise en page du site ou devanture fermée), `Crash` (panne ou hors connexion, reprise automatique), textes et codes dans `content.ts`, catalogue `/design/erreurs` |
| `src/features/marketing/` | Landing, illustrations animées, carte du Cameroun, `DeviceCarousel`, `LiveIsland`, `PricingTicket` |
| `src/features/seo/` | `ArticlePage` (gabarit de contenu), `HubPage`, `Rich` (**gras** et liens) |
| `src/features/tools/` | Outils gratuits, `QrOutput` (QR en PNG et SVG), `payloads.ts` (wa.me, Wi-Fi, vCard) |
| `src/features/waitlist/` | `WaitlistForm`, `ComingSoon`, `ComingSoonPage` : tout ce qui n'est pas prêt passe par là |

**Animation** : `InView` pose `data-inview`, les classes `.iv-*` et `.reveal` de `src/styles/globals.css` ne jouent qu'à
l'écran et s'arrêtent avec `prefers-reduced-motion`.

## 4. Règles

1. **Server Component par défaut.** `"use client"` seulement sur les feuilles qui ont besoin
   d'état, d'événements ou d'API navigateur. Un composant client reçoit des données
   sérialisables, jamais une fonction du DAL.
2. **`src/components/ui` ne connaît pas le métier** : aucune requête, aucune permission, aucun
   texte produit codé en dur.
3. **Masquer selon le rôle n'est pas autoriser** : l'interface lit les permissions du
   `WorkspaceProvider`, le serveur les vérifie de nouveau (04).
4. **Pas d'emoji comme icône** dans l'interface (règle héritée du design Sociolink).
5. **Accessibilité** : primitives Base UI, focus visible, contraste AA (y compris sur
   `--accent`), libellés sur tous les boutons-icônes.
6. **Budget JS de la page publique** : 60 Ko gzip maximum hors React, contrôlé en CI (09).
7. **Catalogue** : le catalogue vivant du kit est actuellement sur `/design` (interdit aux
   robots dans `app/robots.ts`) et sera déplacé/protégé sous `/admin/kit` (opérateurs
   seulement) dès l'arrivée de l'authentification. Storybook est hors lancement.
8. **Vérification visuelle** : toute page ou modification d'interface est contrôlée en mobile
   (`375 × 812`) et bureau (`1440 × 900`), en clair et en sombre, avant merge (D-030).
