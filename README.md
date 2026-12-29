# Karim Haddad | Personal Portfolio & CV

An independent bilingual portfolio for professionals, featuring selected work, keyboard-accessible project dialogs, biography, timelines, skills, contact links, and a local PDF CV. Karim and the three sample projects are fictional. Sample contact fields are blank.

## Start locally

Use Node.js 22 or newer in this folder.

```sh
npm ci
npm run dev
npm run validate
npm test
npm run lint
npm run build
npm run preview
```

The project uses React, JSX, Vite, Tailwind CSS, Lucide React, and native browser APIs. Use the Vite preset on your static host, build with `npm run build`, and publish `dist/`. The site has one page with anchors and needs no route rewrites or environment variables. Set crawler-visible metadata in `index.html` for each deployment.

| Path | Purpose |
| --- | --- |
| `src/data/` and `src/locales/` | Reusable content, settings, theme and interface translations |
| `src/App.jsx`, `src/components/` and `src/index.css` | Studio Edition template implementation |
| `src/utils/` | Content rules, schema validation and `motion.js` (scroll reveals, header state, active section) |
| `public/` | Local WebP photos, PDF CV, favicon and licensed fonts |
| `scripts/` and `tests/` | Build-time asset validation and Node tests |

## Design and motion

Studio Edition keeps the white, ink and cobalt palette from `src/data/theme.json` on a visible Swiss grid (4 columns on phones, 12 on larger screens). Headlines are revealed by a cobalt wipe. A strip under the hero shows the location, the current role (the experience entry with no end date) and the number of projects. Work is a numbered project index: on wide screens a large preview follows the row that is hovered or focused, and on phones each row shows its photo. Skills appear as a grid of cells. The header hides while scrolling down and returns on scroll up. Switching language runs a short cobalt curtain. All motion is switched off for visitors who ask for reduced motion.

A future visual template can consume the same versioned JSON files. Each customer copy keeps its own content, media, and language preference key. See [Customization Guide](CUSTOMIZATION_GUIDE.md) and [Data Structure](DATA_STRUCTURE.md).

## Studio Edition

This source folder is the Studio template. Its white and cobalt palette, portrait-first mobile hero, featured project layout, and editorial timeline use the same data schema as Midnight & Lime. The shared product README explains how to choose a template.
