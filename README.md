# Kızıl.dev — Ultimate Frontend Experience

Premium, responsive React/Vite frontend prototype for Kızıl.dev.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Experience highlights

- Cinematic Kızıl.dev opening loader with staged progress and animated brand mark.
- Type-delete-write hero headline cycling through three brand statements.
- Animated hero composition, floating status cards, orbiting core and ambient light.
- Scroll progress indicator and back-to-top control.
- Scroll-triggered reveal animations with staggered timing.
- Route entrance transitions and pointer-following card spotlights.
- Responsive navigation, modals, search/filter, forms, FAQ accordions and toast feedback.

## Included areas

- Public corporate website: home, services, solutions, products, about, contact, support, privacy and terms.
- Client portal: overview, projects, support tickets, invoices, files and account settings.
- Admin portal: overview, customers, projects, requests, leads, content and settings.

## Demo routes

- `/` public website
- `/giris` customer sign-in (any email/password continues to demo client portal)
- `/admin-giris` admin sign-in (any email/password continues to demo admin portal)
- `/panel` client portal
- `/admin` admin portal

## Cloudflare Pages deployment

Keep the existing GitHub repository and Cloudflare Pages project. Replace the repository's project files with the contents of this project, commit the changes, and let Cloudflare Pages deploy the new commit.

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

## Important

This is a frontend-only prototype. Authentication, authorization, database persistence, email delivery, payment processing, file storage, AI integrations and real-time updates are not connected. Forms and portal actions are simulated in the browser. Connect a secure Laravel API/backend before production use. Do not expose admin routes as a security boundary; enforce all permissions server-side.
