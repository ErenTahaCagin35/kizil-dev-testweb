# Kızıl.dev — Premium Frontend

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

## Included
- Public corporate website: home, services, solutions, products, about, contact, support, privacy and terms.
- Client portal: overview, projects, support tickets, invoices, files and account settings.
- Admin portal: overview, customers, projects, requests, leads, content and settings.
- Responsive desktop/mobile navigation, modals, search/filter, forms, FAQ accordions, toast feedback, animated hero, geometric CSS artwork and micro-interactions.
- Demo data and simulated interactions.

## Demo routes
- `/` public website
- `/giris` customer sign-in (any email/password continues to demo client portal)
- `/admin-giris` admin sign-in (any email/password continues to demo admin portal)
- `/panel` client portal
- `/admin` admin portal

## Important
This is a frontend-only prototype. Authentication, authorization, database persistence, email delivery, payment processing, file storage, AI integrations and real-time updates are not connected. The forms and portal actions are simulated in the browser. Connect a secure Laravel API/backend before production use. Do not expose admin routes as a security boundary; enforce all permissions server-side.
