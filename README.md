# Personal Portfolio — Arshath Ahamed M

Source code for my personal developer portfolio built with React and Vite, showcasing my background, technical skills, personal projects, freelance client work, and extracurricular activities.

- **Live Website:** [https://arshath-ad.github.io/](https://arshath-ad.github.io/)
- **Repository:** [https://github.com/Arshath-AD/Arshath-AD.github.io](https://github.com/Arshath-AD/Arshath-AD.github.io)

## Preview

![alt text](./public/projects/preview.png)

## Features

- **Hero Section:** Layered foreground cutout and background artwork with independent floating animations, mouse-based depth parallax on desktop, letter-by-letter headline hover physics, and a sticky mini-avatar on scroll.
- **About:** Responsive desktop bento grid and mobile dossier cards highlighting my academic background, development focus, and athletics.
- **Meet Me:** Personal introduction video section powered by a click-to-load `youtube-nocookie.com` thumbnail facade so the embed only loads when played.
- **Technical Skills:** Categorised toolkit covering core languages, web application frameworks, databases, and developer tools with themed card layouts.
- **Personal Projects:** Interactive comic-panel project grid with a modal slideshow viewer, tech stack tags, feature breakdown, and keyboard/focus management.
- **Freelance & Client Work:** Dedicated case-study section separated from personal experiments, featuring client projects with live website links, repository links, contributions, and tech stacks.
- **Life Outside Code:** Scrapbook-style extracurricular showcase with lazy-loaded looping video previews and a modal video player.
- **Contact & Navigation:** Direct email, LinkedIn, and GitHub links, a Resume modal viewer, smooth scrolling via Lenis, a custom desktop cursor trail, and a mobile section-indicator sidebar.

## Tech Stack

- **React 18** — UI components and state management
- **Vite 5** — Development server and production bundler
- **JavaScript (ES2022) & CSS3** — Application logic, custom properties, and responsive layouts
- **Framer Motion** — Scroll reveals, layout transitions, spring interactions, and parallax
- **React Lenis** — Smooth wheel and anchor scrolling
- **ESLint 8** — Static code linting

## Getting Started

Clone the repository and install dependencies locally:

```bash
git clone https://github.com/Arshath-AD/Arshath-AD.github.io.git
cd Arshath-AD.github.io
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — Starts the local Vite development server with hot module replacement.
- `npm run lint` — Runs ESLint across `.js` and `.jsx` files with zero warnings allowed.
- `npm run build` — Bundles the production site into the `dist/` directory.
- `npm run preview` — Serves the built `dist/` output locally to verify the production bundle.

## Project Structure

```text
Arshath-AD.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions build and Pages deployment workflow
├── public/
│   ├── assets/              # Static images and optimised MP4 video clips
│   ├── projects/            # Project preview screenshots
│   ├── robots.txt           # Search crawler rules
│   └── sitemap.xml          # Site URL and image sitemap
├── src/
│   ├── components/          # Section and UI components (Hero, About, MeetMe, Projects, ClientWork, etc.)
│   ├── data/                # Structured data modules (e.g. client projects)
│   ├── hooks/               # Shared React hooks (modal focus/scroll management)
│   ├── animations.css       # Custom cursor and motion helper styles
│   ├── App.jsx              # Root layout and Lenis smooth-scroll setup
│   └── main.jsx             # React entry point
├── index.html               # HTML shell, SEO metadata, and font/icon loading
├── style.css                # Global design tokens and responsive section styles
├── vite.config.js           # Vite build, chunk-splitting, and PostCSS config
├── .eslintrc.cjs            # ESLint 8 configuration
└── package.json             # Dependencies and npm scripts
```

## Deployment

- **Production Branch:** `main`
- **Hosting:** GitHub Pages
- **CI/CD:** GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml))

Every push to `main` (or a manual `workflow_dispatch` trigger) runs the `Build and Deploy Portfolio` workflow on `ubuntu-latest` with Node.js 20:

1. Checks out the repository and installs dependencies with `npm ci`.
2. Runs `npm run lint` and `npm run build`.
3. Uploads the generated `./dist` directory via `actions/upload-pages-artifact` and deploys it to GitHub Pages with `actions/deploy-pages`.

## Author

- **Name:** Arshath Ahamed M
- **Portfolio:** [https://arshath-ad.github.io/](https://arshath-ad.github.io/)
- **GitHub:** [https://github.com/Arshath-AD](https://github.com/Arshath-AD)
- **LinkedIn:** [https://www.linkedin.com/in/arshathad/](https://www.linkedin.com/in/arshathad/)
