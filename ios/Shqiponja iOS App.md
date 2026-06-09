---
tags:
  - project/active
  - ios
  - swift
  - shqiponja
created: 2026-06-09
status: in-progress
platform: iOS / Android
repo: https://github.com/cetijunior/Shqiponja/tree/claude/shqiponja-mobile-app-design-0df3kt/ios
figma: https://www.figma.com/design/163wAQgQuxyVzPOlFoZsOd
---

# Shqiponja iOS App

> Civic-tech transparency platform for Albania — mobile companion to [shqiponja.al](https://shqiponja.al)

---

## 🗂 Project Info

| | |
|---|---|
| **Repo** | `cetijunior/Shqiponja` → branch `claude/shqiponja-mobile-app-design-0df3kt` → `ios/` |
| **Xcode project** | `ios/ShqiponjaApp.xcodeproj` |
| **Bundle ID** | `al.shqiponja.app` |
| **Target** | iOS 17+, SwiftUI |
| **Figma** | [Shqiponja Mobile App Design](https://www.figma.com/design/163wAQgQuxyVzPOlFoZsOd) — 2 pages (v1 draft + v2 redesign in progress) |
| **Design tokens** | Mirrored from `globals.css` + `tailwind.config.ts` |

---

## ✅ Done

- [x] `Theme.swift` — full design token system (parchment/ink/red palette, score tier colours, font helpers)
- [x] Models: `Investment`, `PublicFigure`, `CalendarEvent` (match Mongoose schemas from web)
- [x] `ContentView` — 4-tab `TabView` (Kryefaqja · Investimet · Figurat · Ngjarjet)
- [x] `HomeView` — dot-grid hero, badge pill, stats bar, investment cards, figures section
- [x] `InvestmentsView` — search, sector filter chips, accent-left card list
- [x] `FiguresView` — period picker, hero/watch mode toggle, ranked figure rows with MeterBar
- [x] `EventsView` — search, event cards (dark date block, RSVP toggle, Telegram link), FAB
- [x] Shared components: `ShqiponjaNavbar`, `SectionHeader`, `StatusBadge`, `MeterBar`, `InvestmentRow`, `FigureRow`, `EventCard`, `PrimaryButton`
- [x] `Info.plist`, `Assets.xcassets` with AccentColor (`#C8392B`)
- [x] Committed + pushed to GitHub

---

## 🔲 Next Session — High Priority

- [ ] **`APIClient.swift`** — async/await networking layer hitting `/api/articles`, `/api/figures`, `/api/events`, `/api/stats`
  - Base URL from `SHQIPONJA_API_URL` scheme env var
  - Dev: local Next.js · Prod: Vercel URL
- [ ] **Wire data** into all 4 views (replace sample/empty arrays with real API calls)
- [ ] **`ProfileView`** — figure detail screen
  - Dark header with avatar ring + verified badge
  - Score ring (like website's `ScoreCard` full variant)
  - `MeterBar` + support/boycott counts
  - Recent actions list with positive/negative impact colour coding
  - "Dërgo Raport" CTA at bottom
- [ ] **`InvestmentDetailView`** — project detail screen
  - Hero with featured badge
  - Metadata chips (sector, region, value, status)
  - Full description (Albanian + English toggle)
  - Source links + share sheet
- [ ] **`SubmitView`** — report submission form
  - Figure picker, action type (positive/negative/neutral), category, description, source URL(s)
  - Mirrors `/submit` page from web

---

## 🔲 Next Session — Medium Priority

- [ ] **`MapView`** — MapKit with red investment pins + green event pins, search, detail popup
- [ ] **`UserDefaultsRSVP`** — persist RSVP state locally (mirrors website's `localStorage`)
- [ ] **`SplashView`** — first-launch screen (dark bg, dot grid, logo, animated to `ContentView`)
- [ ] **Deeplinks** — `shqiponja://project/:slug`, `shqiponja://figure/:id`, `shqiponja://event/:slug`
- [ ] **App icon** — eagle silhouette on `#C8392B` red background (1024×1024)

---

## 🎨 Figma Status

| Page | Status |
|---|---|
| `Mobile Screens` (v1) | 7 screens drafted — Splash, Home, Investments, Figures, Events, Profile, Submit |
| `v2 – iOS & Android` | Redesign started — hit Figma Starter plan MCP rate limit |

**To continue Figma work:** upgrade Figma plan → MCP tool calls unlock → pick up `v2 – iOS & Android` page, 4 screens left (Profile, Project Detail, Submit, Map).

---

## 🎨 Design Tokens (quick ref)

```swift
Theme.parchment      // #F5F2EB — main background
Theme.parchmentAlt   // #EDEAE2 — inputs, secondary bg
Theme.ink            // #1A1A18 — primary text, navbar
Theme.inkMuted       // #6B6558 — secondary text
Theme.inkDim         // #9A9488 — placeholders, disabled
Theme.red            // #C8392B — CTA accent (use sparingly)
Theme.green          // #2D6A4F — approved / positive
Theme.border         // #D4D0C6 — card borders
```

Fonts: **Inter** (system fallback for Playfair Display / IBM Plex Sans on iOS)

---

## 📁 File Tree

```
ios/
├── HANDOFF.md
├── ShqiponjaApp.xcodeproj/
│   └── project.pbxproj
└── ShqiponjaApp/
    ├── ShqiponjaApp.swift        ← @main entry
    ├── ContentView.swift         ← TabView root
    ├── Theme.swift               ← design tokens
    ├── Info.plist
    ├── Assets.xcassets/
    ├── Models/
    │   ├── Investment.swift
    │   ├── PublicFigure.swift
    │   └── Event.swift
    └── Views/
        ├── Shared/Components.swift
        ├── Home/HomeView.swift
        ├── Investments/InvestmentsView.swift
        ├── Figures/FiguresView.swift
        └── Events/EventsView.swift
```

---

## 🔗 Related Notes

- [[Shqiponja Web]] 
- [[Albania Civic Tech]]
