# The Lab Coffee Bar — Concept Website

A concept website for **The Lab Coffee Bar** in Eastcliff, Johannesburg South, built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

## Features

- **Live SAST Status & Clock**: Uses `Intl.DateTimeFormat` (`Africa/Johannesburg`) to display real-time open/closed status and SAST time in the hero, Lab Report card, and footer.
- **Interactive Menu**: Searchable and filterable across *All Items*, *Morning Synthesis*, *Burgers & Pregos*, and *Coffee Bar*, with one-click **+ Add to Tray** actions.
- **Pre-Order Tray Drawer**: `localStorage`-persisted slide-over drawer with quantity steppers, item removal, automatic complimentary drink notice when **Lab Breakfast (R70)** is added, and formatted WhatsApp takeaway order export.
- **Brew Formula Customizer**: Interactive configurator for vessel size, milk base, espresso shots, and temperature that generates a live formula code (e.g., `C8H10N4O2-S2-H65`) and adds custom drinks directly to the tray.
- **Private Event Package Builder**: Selectable event packages (*Half Package*, *Full Package*, *Spit Braai Event*, *Christmas / Year-End Party*), 10–80 guest slider, optional add-on toggles, and WhatsApp quote request generator.
- **Facilities & Peer-Reviewed Carousel**: 6-item amenities strip and an interactive review carousel with star-rating filters (`All`, `5★`, `4★`), navigation arrows, and slide indicators.
- **Visit Us & Click-to-Copy**: Operating hours table, Google Maps directions link, and click-to-copy buttons for address, phone, and WhatsApp with toast confirmation.

## How It Works

The site runs as a fully client-side React application with no backend required:

- **Static Data Modules (`src/data/`)**: Menu items (`menu.ts`), customer reviews and amenities (`reviews.ts`), and business contact/URL helpers (`business.ts`) are stored as typed TypeScript modules.
- **SAST Open/Closed Calculation (`useSastStatus`)**: Evaluates the current weekday and time in `Africa/Johannesburg` via `Intl.DateTimeFormat` every 15 seconds, updating the open/closed badges and `SAST HH:MM` clock regardless of the visitor's local timezone.
- **Pre-Order Tray & Persistence (`useTray`)**: Manages cart state in React and persists items to `localStorage` (`thelab_tray_v1`). Adding `Lab Breakfast (br-02)` automatically triggers the complimentary drink banner in `TrayDrawer`.
- **Formula & Quote Generation**:
  - `BrewCustomizer` computes a formula code (`C8H10N4O2-S<shots>-<H65|IC>`) and Rand price from the selected vessel size, milk base, espresso shots, and temperature, then adds the custom drink to the tray.
  - `TrayDrawer` and `EventBuilder` format the current order or event configuration into a pre-filled `https://wa.me/27678992565?text=...` link via `buildWhatsAppUrl`.
- **Scroll Reveal & Clipboard Feedback**: `useScrollReveal` uses `IntersectionObserver` to animate sections into view, while `VisitFooter` uses `navigator.clipboard.writeText` paired with `useToast` for copy confirmations.

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with custom `espresso` and `crema` color tokens, `Inter` & `JetBrains Mono` typography, and `.lab-grid` / `.lab-grid-dark` background patterns

## Project Structure

```text
src/
├── components/
│   ├── BrewCustomizer.tsx
│   ├── EventBuilder.tsx
│   ├── Hero.tsx
│   ├── MenuSection.tsx
│   ├── Navbar.tsx
│   ├── ReviewsSection.tsx
│   ├── Toast.tsx
│   ├── TrayDrawer.tsx
│   └── VisitFooter.tsx
├── data/
│   ├── business.ts
│   ├── menu.ts
│   └── reviews.ts
├── hooks/
│   ├── useSastStatus.ts
│   ├── useScrollReveal.ts
│   ├── useToast.ts
│   └── useTray.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Business Details (Concept Reference)

- **Address**: 3 Satara Rd, Eastcliff, Johannesburg, 2130, South Africa
- **Phone**: 010 013 1585
- **WhatsApp**: +27 67 899 2565
- **Hours (SAST)**: Mon–Fri `07:30 – 16:00` · Sat `07:30 – 14:00` · Sun `Closed`
