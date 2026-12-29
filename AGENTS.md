# AGENTS.md

This document describes the project for developers and AI agents working on this codebase.

## Project Overview

Personal portfolio for **Adetola Adebiyi, MBA**, a Senior Digital Marketing Manager. It is a single-page site (`/`) showing case studies, the brands Adetola has worked with, career history, skills, education, testimonials and contact links. There is no backend or database. All copy is static content.

### Portfolio architecture

- `src/content/portfolio.ts` holds **all copy**: profile, brand marquee, pillars, highlights, case studies (with `media` slots and outbound `links`), career, skills, education and testimonials. Edit content here, not in components.
  - There are no placeholders: leave `media: []` or `links: []` until there is a real asset or URL. A case study without media uses a single-column layout. Media types are `image`, `screenshot`, `video` (file URL) and `embed` (iframe URL, e.g. YouTube or Vimeo).
  - Brands can take an optional `logo` path, which replaces the text wordmark in the marquee.
- `src/components/portfolio/primitives.tsx` contains Panel (rounded card), Pill, Eyebrow (`// label` captions), Reveal (scroll fade-in), ThemeToggle, SpinBadge (rotating circular text) and the `cdn()` helper.
- `src/components/portfolio/media.tsx` contains MediaFrame and LinkPill.
- `src/components/portfolio/motion.tsx` contains Magnetic (touch-only pull towards a nearby finger, wrapped around Book a Call, See My Work and every LinkPill) and CardStack (the pinned case study deck). CardStack sets `--covered` and `--deck` per card; the matching styles are in `src/styles.css`.
  - Cards in the stack must have opaque backgrounds, and no ancestor of CardStack may set `overflow: hidden`, or pinning stops working.
  - Click animations (`squash`, `pulse-click`) replay by changing a `key`. All of these effects are off under reduced motion.
- `src/components/portfolio/sections.tsx` contains Header, Hero, BrandMarquee, Work (case studies, all open on load; each collapses independently), About, Experience, Testimonials, Contact and Footer.
- `src/routes/index.tsx` composes the sections.

### Design decisions

- The visual language follows a clean, agency-style layout: a pale grey page, white rounded panels and pill buttons. Typography: the h1 uses VAG Rounded Pro Bold (`font-title`; it's a commercial font loaded only via `local()`, falling back to Nunito ExtraBold), h2 uses League Spartan Medium, and all other text uses League Spartan Light. The narrative structure is a hero (name, title, headline, subhead, two CTAs), a logo strip, expandable case studies with metric blocks, career history and a contact section.
- The gold accent (`--gold`, `--gold-soft`) comes from the suit in the portrait.
- **Theme:** the `.dark` class goes on `<html>`. An inline script in `__root.tsx` applies the saved theme (`localStorage.theme`) or the system theme before first paint. ThemeToggle flips the class and saves the choice.
- **Portrait:** `public/img/adetola-portrait-studio.jpg` is the original photo (`adetola-portrait.jpg`) with the white wall replaced by a dark charcoal studio backdrop. It sits in a rounded `.portrait-stage` card with a `.portrait-grain` texture overlay, and is served through the Netlify Image CDN using `cdn()`.
- Media slots accept `aspect: 'square'` for 1:1 social creatives and `aspect: 'portrait'` (3:4) for phone photos.
- Local images should always go through `cdn(src, width)`.
- `public/Adetola-Adebiyi-Resume.pdf` is linked from the nav, the experience section and the contact section.

### Tech Stack

| Layer         | Technology                                          |
| ------------- | --------------------------------------------------- |
| Framework     | TanStack Start                                      |
| Frontend      | React 19, TanStack Router                           |
| Build         | Vite 8                                              |
| Styling       | Tailwind CSS 4, theme variables in `src/styles.css` |
| UI Components | shadcn/ui (Radix UI + Tailwind)                     |
| Toasts        | sonner                                              |
| Icons         | lucide-react                                        |
| Language      | TypeScript 6.0 (strict mode)                        |
| Deployment    | Netlify, via `@netlify/vite-plugin-tanstack-start`  |

## Directory Structure

```
├── public
│   └── favicon.ico
├── src
│   ├── components
│   │   ├── error-pages.tsx # Themed 404 and route error pages with home/retry actions.
│   │   └── ui          # shadcn/ui controls, overlays, feedback, forms, and tables.
│   ├── examples
│   │   └── validated-form.tsx # Unmounted form pattern with validation, pending, error, and success states.
│   ├── lib
│   │   └── utils.ts    # cn() helper for merging Tailwind classes.
│   ├── routes
│   │   ├── __root.tsx  # HTML shell, <head> metadata (siteName, siteDescription), the tooltip provider, and the toast container.
│   │   └── index.tsx   # Home route (/): placeholder page to replace.
│   ├── router.tsx      # Creates the router from the generated route tree.
│   └── styles.css      # Tailwind import, theme variables for light and dark mode, base styles.
├── components.json     # shadcn/ui config, used by `npx shadcn add`.
├── netlify.toml        # Build command, publish directory, dev server ports.
├── package.json
├── tsconfig.json
└── vite.config.ts      # Vite path aliases and Tailwind, Netlify, TanStack Start, React plugins.
```

`src/routeTree.gen.ts` is generated by the router plugin when the dev server or build runs. Don't edit it.

Shared framework skill source lives in `frameworks/tanstack-start-react/.claude/skills` in this repository, separate from the standalone starter. Consult the matching framework/Netlify skills when available in a generated app; don't assume the starter contains a `.claude` directory.

## Key Concepts

### File-Based Routing

Route files in `src/routes/` define pages and endpoints:

- `__root.tsx` wraps every page.
- `index.tsx` is `/`.
- `about.tsx` would be `/about`.
- `api.*.ts` files are server API endpoints. See the `tanstack-start-api-routes` skill.

### Theme Variables

Colors and corner radius are CSS variables in `src/styles.css` (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--radius`, and more), with a second set under `.dark`. Tailwind exposes them as classes such as `bg-primary`, `text-muted-foreground`, and `border-border`.

Set these variables for the product before you build any page. In components, use the variable classes instead of raw colors like `bg-white` or `text-gray-600`, so the whole site changes when a variable changes.

### UI Components

Ready-made components are in `src/components/ui/`. Use them before writing your own, and restyle them through the theme variables or their variants. Add more with `npx shadcn add <name>`. Show a toast by calling `toast()` from `sonner`; the container is already mounted in `__root.tsx`. `TooltipProvider` is mounted there too, so `Tooltip` works anywhere without its own provider.

| Need               | Components                                                         |
| ------------------ | ------------------------------------------------------------------ |
| Actions and status | Button, Badge, Progress, Skeleton, Alert, Sonner                   |
| Forms              | Input, Textarea, Label, Checkbox, RadioGroup, Switch, Select, Form |
| Overlays and menus | Dialog, Sheet, Popover, DropdownMenu, Tooltip                      |
| Content and layout | Card, Tabs, Accordion, Separator, Table                            |

Use `Form` with React Hook Form and the Zod resolver. Start from `src/examples/validated-form.tsx`; it isn't mounted or connected to a backend. Its required `onSubmit` callback must reject on failure. See [the form pattern](docs/forms.md) for HTTP submission and error handling.

Use Sheet for a mobile menu and DropdownMenu for short action lists. Give Dialog and Sheet an accessible title and description. Pair Checkbox, RadioGroup, Switch, and inputs with visible labels. Reserve tables for tabular data and wrap them in their provided scroll container.

### Design Choices

Set the product's palette, heading/body fonts, and layout before building its screens. Use an explicit user design when supplied; otherwise choose defaults that fit the product. Keep Basic's placeholder until you replace it with the requested product.

- Set `--font-body` and `--font-heading` in `src/styles.css`. Use `font-display` for headings when the product needs a separate heading font.
- Use `max-w-content` for a page container and `max-w-reading` for long text. Keep consistent horizontal padding, such as `px-4 sm:px-6`, and a small repeated spacing scale, such as `gap-4`, `gap-6`, and `py-12`.
- Keep one main heading per page and a clear heading order. Use muted text for supporting copy, not essential low-contrast labels.
- Preserve focus rings. Give icon-only buttons an accessible name. Ensure actions work with a keyboard and on narrow screens.
- Use short color/opacity transitions. Add `motion-reduce:transition-none` or `motion-reduce:animate-none` when adding motion; don't make essential content depend on animation.
- Provide loading, empty, error, and success states for each data-driven screen. Skeletons should follow the shape of the content they replace.

### Routing and Server Data

Router types are registered in `src/router.tsx`, so use typed `Link` destinations and route parameters. The root route supplies the themed 404 page; the router's default error component supplies the safe retry/home page, including child-route SSR failures. Use `throw notFound()` for absent records; keep unexpected failures on the error path. See [routing conventions](src/routes/README.md).

Start with route loaders and server functions for server data. Validate server-function input with `.validator(...)`, keep secrets on the server, and handle HTTP failures before returning data. See [the data-fetching pattern](docs/data-fetching.md). Add TanStack Query only when client-side caching, mutations, or background refresh are needed.

### Browser Storage

Pages are rendered on the server first, where `window` and `localStorage` don't exist. Read `localStorage` inside `useEffect`, not during render or in a `useState` initializer, or the first render will differ from the server HTML and React will log a hydration error.

## Configuration Files

| File             | Purpose                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `vite.config.ts` | Vite path aliases and Tailwind, Netlify, TanStack Start, React plugins                           |
| `tsconfig.json`  | Strict TypeScript, with the `@/*` alias for `src/*`                                              |
| `netlify.toml`   | Builds with `vite build`, publishes `dist/client`, dev server on port 8888 proxying Vite on 3000 |

## Development Commands

Use Node 22.13+ on the Node 22 line, Node 24, or Node 26+. The installed lint and test tools set this minimum alongside the framework.

```bash
npm run dev        # Start the Vite dev server on port 3000
npm run build      # Production build
npm run typecheck  # Type-check with tsc; the build doesn't
npm run lint       # Check TypeScript and React Hooks rules
npm run format:check # Check formatting
npm run format     # Format project files
npm test           # Run local form, control, and error page tests
npm run preview    # Preview the production build
```

## Conventions

- Components: PascalCase. Utilities and hooks: camelCase. Route files: kebab-case.
- Import from `src` with the `@/` alias.
- TypeScript fails on unused locals and parameters, so remove what you don't use.
- Use React hooks for state.
- Run the dev server or build once to generate route types before type-checking a fresh copy.
- Run build, typecheck, lint, format:check, and tests before reporting completion. Verify changed user flows locally; a passing build doesn't prove an interaction works.

## Application Name

Set the product's name and description in `src/routes/__root.tsx`:

- `siteName` is the page title and the title shown when the link is shared.
- `siteDescription` is the meta description and the description shown when the link is shared.

Then replace the placeholder heading and text in `src/routes/index.tsx`.
