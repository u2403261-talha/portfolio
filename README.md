# Talha Rafiq — Developer Portfolio

Personal developer portfolio for **Talha Rafiq**, a B.Tech Computer Science and Engineering student at Rajagiri School of Engineering & Technology focused on software engineering and full-stack web development.

Built as a static single-page application with React, TypeScript, Vite, and Tailwind CSS, featuring a minimalistic editorial layout, data-driven project showcase pages, an inline PDF resume viewer, and direct contact pathways.

**Live Demo:** `https://your-portfolio.vercel.app` *(update with your live Vercel URL after deployment)*

---

## Features

- **Minimalistic Responsive Layout:** Designed for mobile, tablet, laptop, and desktop screens with adaptive typography, sticky navigation on inner routes, and a full-screen mobile navigation menu.
- **Data-Driven Projects System:** All project metadata lives in `src/data/projects.ts`. Featured and standard projects render dynamically on the homepage, and each entry automatically gets a dedicated detail page at `/projects/:slug` (including overview, problem statement, solution, key features, architecture notes, challenges, links, and screenshot gallery).
- **Inline Resume Preview & Download:** Renders `public/documents/Talha_Rafiq_Resume.pdf` directly on canvas via lazy-loaded `pdfjs-dist` when scrolled into view, alongside direct open-in-new-tab and download actions.
- **Direct Contact Pathways:** Includes direct Gmail compose links, WhatsApp link, one-click email copy, a quick contact modal, and a static frontend message draft form that opens pre-filled in Gmail.
- **Smooth Motion & Accessibility:** Respects `prefers-reduced-motion`, includes keyboard-accessible modals and skip-to-content navigation, and uses route-level code splitting for fast initial page loads.
- **Custom 404 Page:** Graceful fallback page for invalid URLs or unknown project slugs, backed by SPA rewrites in `vercel.json`.

---

## Technology Stack

- **Framework:** React 19, TypeScript
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom` v7)
- **Animations & Scrolling:** Motion (`motion`), Lenis (`lenis`)
- **Icons:** Lucide React (`lucide-react`)
- **PDF Rendering:** PDF.js (`pdfjs-dist`)
- **Deployment Target:** Vercel (static Vite build)

---

## Project Structure

```text
.
├── index.html                  # HTML entry point, SEO/Open Graph metadata, fonts, JSON-LD
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration
├── vercel.json                 # Vercel Vite config, SPA rewrites, security & cache headers
├── vite.config.ts              # Vite configuration and vendor chunk splitting
├── public/
│   ├── favicon.svg             # Custom SVG favicon
│   ├── documents/
│   │   └── Talha_Rafiq_Resume.pdf
│   └── images/
│       ├── profile/            # Profile portrait
│       └── projects/           # Project thumbnails and screenshots
└── src/
    ├── App.tsx                 # Route configuration with lazy-loaded detail & 404 routes
    ├── main.tsx                # React DOM entry point
    ├── index.css               # Tailwind CSS v4 theme tokens and base styles
    ├── components/             # Section and UI components (Hero, About, Projects, Resume, Contact, etc.)
    ├── context/                # UIContext (Lenis scroll, modal/menu state, intro state)
    ├── data/                   # Centralized content files (personal, projects, services, skills, education)
    ├── hooks/                  # Custom hooks (useActiveSection, useLocalClock)
    ├── layouts/                # MainLayout (Navbar, Footer, NavMenu, ContactModal, PageLoader)
    └── pages/                  # Route pages (Home, ProjectDetails, NotFound)
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (or compatible LTS version)
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/u2403261-talha/<repository-name>.git
cd <repository-name>
npm install
```

No environment variables are required to run or build this project.

### Local Development

Start the Vite development server on port `3000`:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### TypeScript Type Checking

Run the TypeScript compiler check without emitting files:

```bash
npm run lint
```

### Production Build

Build the optimized production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deployment on Vercel

This repository is preconfigured for Vercel via `vercel.json`:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** All non-asset paths rewrite to `/index.html` so direct visits and page refreshes on routes like `/projects/carepoint` work without 404 errors.
- **Environment Variables:** None required.

To deploy:

1. Push this repository to GitHub.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the detected Vite settings (`npm run build` / `dist`) and click **Deploy**.
4. Once live, replace the placeholder Live Demo URL at the top of this README with your Vercel domain.

---

## Author

**Talha Rafiq**

- **GitHub:** [https://github.com/u2403261-talha](https://github.com/u2403261-talha)
- **LinkedIn:** [https://linkedin.com/in/talha-rafiq5](https://linkedin.com/in/talha-rafiq5)
- **Email:** [rafiqtalha5@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=rafiqtalha5@gmail.com)
