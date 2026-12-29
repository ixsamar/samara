# Samara — Portfolio (React.js + TypeScript)

Single-codebase React.js portfolio responsive for **desktop**, **mobile browsers**, and **iOS/Android WebViews**.

## Folder Structure

Each screen lives in its own folder under `src/screens/` and is connected inside `src/screens/Home/Home.tsx`:

- `src/screens/Hero/` — Intro, eye-tracking pill (`"I'm watching you."`), impact metrics, shipped orgs
- `src/screens/Projects/` — Filterable cards (MOEI, DoE, FuelPrice, BOJ App) + detail modal
- `src/screens/Expertise/` — 3-column dark IDE-style expertise grid
- `src/screens/Experience/` — Work timeline, education, certifications, full tech stack
- `src/screens/OffTheClock/` — Interactive frosted-glass folders + modal drawer
- `src/screens/Contact/` — Split editorial contact card + form (Web3Forms / `mailto:` fallback)
- `src/screens/SkillsFooter/` — Matter.js falling keywords physics pit + footer
- `src/screens/Home/` — Connects every screen with scroll-spy navigation

Shared components in `src/components/`: `Header`, `EyeTracker`, `FlyingBirds`, `ResumeModal`.

All portfolio data lives in `src/data/`.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production (or WebView Bundle)

```bash
npm run build
```

Output is written to `dist/` with relative asset paths (`base: './'`) so it can be hosted anywhere or bundled directly inside a mobile WebView.

## Free Contact Form Setup (Optional)

1. Go to https://web3forms.com and enter `samarareddy437@gmail.com`.
2. Copy the free access key.
3. Add a `.env` file (or environment variable in Vercel/Netlify):
   ```env
   VITE_WEB3FORMS_KEY=your_access_key_here
   ```
Without a key, the form gracefully opens the visitor's email client with the message pre-filled.

## Free Hosting

- **Vercel (Recommended):** Push to GitHub → import repo at https://vercel.com → Vite preset auto-detected (`npm run build`, output `dist`) → Deploy.
- **Netlify:** Connect Git repo or drag-and-drop `dist/` at https://netlify.com.
- **Cloudflare Pages:** Connect Git repo at https://pages.cloudflare.com (Vite preset, output `dist`).
- **GitHub Pages (Auto-deploy on every push to `main`):** Live URL `https://ixsamar.github.io/samara/` via `.github/workflows/deploy.yml` (set **Settings → Pages → Source: GitHub Actions**).
