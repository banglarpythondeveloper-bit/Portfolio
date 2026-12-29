# Personal Portfolio

A multi-page React portfolio with React Router routes for Home, About, Skills,
Projects, and Contact, plus a horizontal skills carousel, theme switcher,
project filters, mobile navigation without a burger menu, a scroll-aware
auto-hiding header, and a validated contact form. Route transitions, buttons,
and project cards include subtle motion effects and respect reduced-motion
preferences.

Styling is implemented with Tailwind CSS v4 utilities through the Vite plugin.
Component layout and responsive styles live in JSX utility classes; `src/index.css`
contains Tailwind imports, theme tokens, and global base styles.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to check the project and create a
production build in `dist/`.

## Portfolio content

- Personal details and contact email are in `src/components/`.
- The CV PDF is stored in `public/Syed-Abdul-Ahad-CV.pdf` and linked from the
  home-page hero.
- React Router page components are in `src/pages/`; the site routes are `/`,
  `/about`, `/skills`, `/projects`, and `/contact`.
- Skills and work areas are in `src/data/portfolioData.js`. The work cards
  describe service areas, not completed client projects; private client work
  is intentionally not displayed.
- The birth date and education details are intentionally omitted.
- The contact form currently validates in the browser and displays a local
  success message. Connect a form service or backend to receive submissions.

When deploying to a static host, configure it to serve `index.html` for
unknown paths so direct visits and refreshes on routes such as `/about` work.

The profile illustration and work-area graphics are local SVG assets. Web fonts
load from an external URL and can be replaced with local assets if desired.
