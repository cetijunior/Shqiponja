# Shqiponja iOS App – Handoff Note

> **Status:** Minimal scaffold complete — ready to continue.
> **Session ended:** 2026-06-09
> **Figma file:** https://www.figma.com/design/163wAQgQuxyVzPOlFoZsOd

---

## What's Done

### Xcode Project Structure
- `ShqiponjaApp.xcodeproj` — valid Xcode 15 project, targets iOS 17+, bundle ID `al.shqiponja.app`
- `Theme.swift` — all design tokens from the website (exact hex values, score tier colours, font helpers)
- Models: `Investment`, `PublicFigure`, `CalendarEvent`
- Views scaffolded (compile, no data yet):
  - `ContentView` — TabView with 4 tabs
  - `HomeView` — hero section, stats bar, investment cards, figures section
  - `InvestmentsView` — search, sector filter chips, list
  - `FiguresView` — period picker, hero/watch toggle, ranked list
  - `EventsView` — search, event cards with RSVP + Telegram actions, FAB
- Shared components: `ShqiponjaNavbar`, `SectionHeader`, `StatusBadge`, `MeterBar`, `InvestmentRow`, `FigureRow`, `EventCard`, `PrimaryButton`

### Figma Design
- File has 2 pages:
  - `Mobile Screens` (v1 draft — 7 screens + overview)
  - `v2 – iOS & Android` (redesign in progress — hit Figma Starter plan rate limit)
- Theme used: parchment `#F5F2EB` bg, `#1A1A18` ink, `#C8392B` red accent (sparingly), editorial feel

---

## What's Next

### High priority
- [ ] Wire up API calls — base URL from `SHQIPONJA_API_URL` env var, hitting the same Next.js `/api/*` routes
- [ ] `ProfileView` — figure detail: dark header, avatar, score ring, meter bar, recent actions list, support/boycott CTA
- [ ] `InvestmentDetailView` — project hero, metadata chips, description, source links, share sheet
- [ ] `SubmitView` — report form matching website's `/submit` page
- [ ] `SplashView` — shown on first launch, animates to `ContentView`

### Medium priority
- [ ] `MapView` — embed MapKit with investment pins (red) and event pins (green), matching `/investments` map panel
- [ ] Networking layer — `APIClient.swift` with async/await, models already done
- [ ] `UserDefaultsRSVP` — local RSVP state (mirrors website's localStorage approach)
- [ ] Deeplinks — `shqiponja://project/:slug`, `shqiponja://figure/:id`, `shqiponja://event/:slug`

### Design
- [ ] Complete Figma v2 redesign (needs Figma plan upgrade for MCP tool calls)
- [ ] Remaining screens: Profile, Project Detail, Submit Report, Map
- [ ] App icon — eagle silhouette on `#C8392B` red background
- [ ] LaunchScreen using parchment + dot grid pattern

### Config needed
- Signing: set your Apple Developer Team ID in Xcode → Signing & Capabilities
- API base URL: add `SHQIPONJA_API_URL` to scheme environment variables (dev: your local Next.js, prod: vercel URL)

---

## Design Tokens (quick reference)

| Token | Value | Use |
|---|---|---|
| `parchment` | `#F5F2EB` | Main background |
| `parchmentAlt` | `#EDEAE2` | Secondary bg, input fields |
| `ink` | `#1A1A18` | Primary text, navbar |
| `inkMuted` | `#6B6558` | Secondary text |
| `inkDim` | `#9A9488` | Placeholder, disabled |
| `red` | `#C8392B` | CTAs, accent — use sparingly |
| `green` | `#2D6A4F` | Approved / positive |
| `border` | `#D4D0C6` | Card borders |

Fonts: **Inter** (system fallback for Playfair Display / IBM Plex Sans on iOS)

---

## File Tree

```
ShqiponjaApp/
├── ShqiponjaApp.xcodeproj/
│   └── project.pbxproj
└── ShqiponjaApp/
    ├── ShqiponjaApp.swift       @main entry
    ├── ContentView.swift        TabView root
    ├── Theme.swift              Design tokens
    ├── Info.plist
    ├── Assets.xcassets/
    ├── Models/
    │   ├── Investment.swift
    │   ├── PublicFigure.swift
    │   └── Event.swift
    └── Views/
        ├── Shared/
        │   └── Components.swift  (Navbar, Badges, MeterBar, Rows, Buttons)
        ├── Home/HomeView.swift
        ├── Investments/InvestmentsView.swift
        ├── Figures/FiguresView.swift
        └── Events/EventsView.swift
```
