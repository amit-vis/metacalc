# MetaCalc — Industrial Metal Weight & Cost Calculator

[![Live](https://img.shields.io/badge/Live-metacalc.in-1d4ed8)](https://metacalc.in)
[![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PageSpeed](https://img.shields.io/badge/PageSpeed-98%2F100-brightgreen)](https://pagespeed.web.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A production web application that calculates **structural weight and cost estimates** for 12+ industrial metal profiles — pipes, beams, plates, bars and more. Built for engineers, fabricators and procurement teams who need fast, accurate material math without a spreadsheet.

🔗 **Live:** [metacalc.in](https://metacalc.in)

---

## ✨ Features

- **12+ metal profiles** — pipes, beams, plates, bars, angles, sheets and more, each with profile-specific weight formulas.
- **Instant weight & cost estimation** — sub-50ms client-side calculation, no server round-trip.
- **Material & dimension inputs** — density-aware calculations across common metals and alloys.
- **SEO-optimized** — server-rendered pages with automated metadata across 15+ calculator routes.
- **Responsive UI** — mobile-first, works on site/field devices.
- **98/100 Google PageSpeed** score on production.

---

## 🖼️ Screenshots

<!-- Add 2–3 screenshots of the live app here. Example: -->
<!-- ![Home](./docs/screenshot-home.png) -->
<!-- ![Pipe calculator](./docs/screenshot-pipe.png) -->

> _Add screenshots to a `/docs` folder and link them here — recruiters scan visuals first._

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js (Server-Side Rendering) |
| Language | TypeScript |
| UI | React.js, Tailwind CSS |
| Rendering | SSR + automated SEO metadata |
| Deployment | [e.g., Vercel] |

---

## ⚡ Performance & SEO

- **Sub-50ms** client-side calculation (pure functions, no network dependency on compute).
- **Next.js SSR** for fast first paint and crawlable content.
- **Automated SEO metadata** generated across 15+ calculator routes (per-profile titles, descriptions, Open Graph tags).
- Achieves a **98/100 Google PageSpeed** score.

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm / yarn / pnpm

### Installation

```bash
# Clone the repo
git clone https://github.com/amit-vis/metacalc.git
cd metacalc

# Install dependencies
npm install

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Environment variables (if any)

```env
# Add any required env vars here, e.g.:
# NEXT_PUBLIC_SITE_URL=https://metacalc.in
```

---

## 📁 Project Structure

```
metacalc/
├── src/
│   ├── app/ (or pages/)   # Next.js routes — one per calculator profile
│   ├── components/        # Reusable UI components
│   ├── lib/               # Weight & cost calculation logic
│   └── styles/            # Tailwind config & global styles
├── public/                # Static assets
└── ...
```

> _Adjust to match your actual structure._

---

## 🧮 How the Calculation Works

Each metal profile uses a geometry-based volume formula × material density to derive weight, then multiplies by the user's rate for cost:

```
Weight = Volume(profile dimensions) × Density(material)
Cost   = Weight × Rate per unit
```

All compute runs client-side as pure functions, which is why results are instant.

---

## 👤 Author

**Amit Vishwakarma** — Full Stack Software Engineer
[LinkedIn](https://linkedin.com/in/amit-vishwakarma-208583137) · [GitHub](https://github.com/amit-vis)

---

## 📄 License

MIT License — see [LICENSE](./LICENSE).