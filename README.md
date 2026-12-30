<div align="center">

  <img src="public/logo.png" alt="Arthur Ramos Digital logo" width="80" height="80" />

  # Arthur Moreira Ramos: Web Portfolio

  <p align="center">
    <strong>Front-End Developer | React.js, Next.js &amp; TypeScript | Full Stack, Node.js &amp; SaaS</strong>
  </p>

  <p align="center">
    <a href="https://www.arthur-moreira-ramos.com.br" target="_blank"><strong>🌐 View Live Platform</strong></a> •
    <a href="https://www.linkedin.com/in/arthur-moreira-ramos/" target="_blank"><strong>LinkedIn</strong></a> •
    <a href="https://github.com/arthurramoz" target="_blank"><strong>GitHub</strong></a> •
    <a href="mailto:arthurmoreiraramosdev@gmail.com"><strong>Contact</strong></a>
  </p>

  <p align="center">
    <a href="https://github.com/arthurramoz/Portfolio/actions/workflows/ci.yml"><img src="https://github.com/arthurramoz/Portfolio/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js%2015-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/React%2018%2B-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white" alt="styled-components" />
    <img src="https://img.shields.io/badge/Motion-black?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License MIT" />
  </p>

</div>

---

## ⚡ Overview

This repository hosts the source code for my personal web platform, live at **[arthur-moreira-ramos.com.br](https://www.arthur-moreira-ramos.com.br)**. 

I am a Front-End Developer working with React.js, Next.js and TypeScript, with full stack experience in Node.js, PostgreSQL, REST APIs and SaaS products. This site was built from scratch to present my professional projects, case studies and career timeline, with light and dark themes, responsive layouts, accessibility options and a client-side translation system in 5 languages.

---

## 🚀 Key Highlights & Engineering Features

### 🌍 Zero-Reload Multi-Language Engine (i18n)
- Custom client-side internationalization system supporting **5 languages**:
  - 🇧🇷 **Portuguese (pt)**
  - 🇺🇸 **English (en)**
  - 🇪🇸 **Spanish (es)**
  - 🇫🇷 **French (fr)**
  - 🇷🇺 **Russian (ru)**
- Language switching on the client with the choice saved in `localStorage`. Page metadata is defined per route in Portuguese.

### 🎨 Fluid Micro-Interactions & Canvas Visuals
- **Interactive 3D Wave Orb:** Custom Canvas-based interactive particle mesh with cursor proximity physics and real-time animation loops.
- **Micro-Animations:** Fluid enter/exit transitions and staggered orchestrations powered by `motion/react`.

### 🌓 Dual Theme Architecture (Light & Dark Mode)
- Dynamic theme switching via `styled-components` `ThemeProvider`.
- Palette, type scale and breakpoints live in one typed theme (`src/styles`). The choice is saved in `localStorage`, and styles are rendered on the server through the styled-components registry.

### 📱 Responsive Layouts
- Layouts for desktop, tablet and mobile, with lighter effects on phones.
- Custom mobile drawer navigation, tactile touch interactions, and fluid typography.

### 🔍 Production-Ready SEO & Web Standards
- Dynamic XML Sitemaps generated via `next-sitemap`.
- Open Graph & Twitter Cards metadata for rich social previews.
- Structured JSON-LD Schema.org markup for enhanced search engine indexing.
- Page content is prefetched on the server with React Query, so it is present in the initial HTML.

### ♿ Accessibility
- Keyboard navigation, focus trapping in dialogs, skip link, visible focus and support for reduced motion.
- Every public page is checked with axe (WCAG 2.2 AA rules) in both themes, on desktop and mobile. Automated checks do not replace a manual audit.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technologies |
|---|---|
| **Framework & Core** | [Next.js 15](https://nextjs.org/) (App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Styling & Theming** | [Styled-Components](https://styled-components.com/) with SSR registry, CSS Grid/Flexbox |
| **Motion & Graphics** | [Motion](https://motion.dev/) (Framer Motion), HTML5 Canvas 2D Context |
| **State & Data Fetching** | React Context API, [TanStack React Query](https://tanstack.com/query) |
| **Icons & UI Assets** | React Icons, custom SVGs via `@svgr/webpack` |
| **Tooling & Code Quality** | Prettier, ESLint, TypeScript Strict Mode |
| **Testing & CI** | [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/), [Playwright](https://playwright.dev/), [axe](https://github.com/dequelabs/axe-core), GitHub Actions |

---

## 📂 Project Structure

```bash
├── .github/workflows/      # CI pipeline
├── e2e/                    # Playwright flows, page and accessibility checks
├── public/                 # Static assets (images, logos, robots.txt, sitemaps)
├── src/
│   ├── app/                # Next.js App Router (pages, layouts, metadata)
│   ├── components/         # Reusable UI components
│   │   └── Pages/          # Page-specific views (Home, Projects, Cases, Skills...)
│   ├── config/             # Profile facts, navigation, icon and category maps
│   ├── contexts/           # Language, theme, cursor and accessibility
│   ├── hooks/              # Custom hooks (focus trap, filters, contact form...)
│   ├── libs/               # Query client, SSR registry, canvas orb
│   ├── locales/            # Translations (pt, en, es, fr, ru)
│   ├── mock/               # Content as JSON, one file per domain
│   ├── services/           # Data access: the only layer that reads mock/ or calls APIs
│   ├── styles/             # Theme, tokens and global styles
│   ├── test/               # Test setup and code convention tests
│   ├── types/              # Data contracts
│   └── utils/              # Pure functions
├── next-sitemap.config.js  # Sitemap configuration
└── LICENSE                 # MIT License with personal branding exclusion
```

Data flows one way: `mock/*.json` or API → `services` → React Query → components. Replacing a JSON file with a real API only changes its service.

---

## 💻 Getting Started

To run this project locally on your machine:

### Prerequisites
- Node.js **22** (the version used in CI)
- `yarn` 1.x

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/arthurramoz/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_GA_ID=your_google_analytics_id # optional
   ```

4. **Start the development server:**
   ```bash
   yarn dev
   ```

5. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## ✅ Tests & CI

| Command | What it checks |
|---|---|
| `yarn lint` | ESLint, including the 300-line limit per file |
| `yarn typecheck` | TypeScript in strict mode |
| `yarn test` | Unit, component, content and code convention tests |
| `yarn test:coverage` | Same tests with a coverage report in `coverage/` |
| `yarn build && yarn test:e2e` | User flows, all routes and accessibility, against the production build |

The convention tests in `src/test/conventions.test.ts` read the source code and fail when a project rule is broken: hover effects, underlines, side accent borders, colors or font sizes outside the theme, or data read outside the services. The content tests check that the 5 languages have the same keys and that every image referenced in the data exists.

Playwright downloads its browser with `npx playwright install chromium`. To use an installed browser instead, set `PW_CHANNEL=chrome` or `PW_CHANNEL=msedge`. Third-party APIs are mocked in the tests.

GitHub Actions runs all of this on every pull request and on every push to `main`.

---

## 📄 License

This repository is distributed under the **MIT License**. See the [LICENSE](LICENSE) file for complete details.

> **Note on Personal Assets:**  
> The underlying code and architectural patterns are open source. However, all personal branding, imagery, case study write-ups, and logos are strictly copyrighted © Arthur Moreira Ramos.

---

<div align="center">
  <sub>Designed & Developed with precision by <strong>Arthur Moreira Ramos</strong>.</sub>
</div>
