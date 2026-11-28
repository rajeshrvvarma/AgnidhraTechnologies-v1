# Agnidhra Technologies — Website

Responsive multi-page website for Agnidhra Technologies, built with React, Vite and TypeScript.

## Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS 4 via the Vite plugin
- React Router
- Lucide icons
- Netlify hosting

## Local development
Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

## Validation and production build
```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

Netlify publishes the `dist` directory. The redirect in `netlify.toml` supports direct navigation to client-side routes.

## Enquiry form
The contact page uses Netlify Forms markup. The static form declaration is included in `index.html` so Netlify can detect the form when the site is built. After the first successful deploy, verify that **Forms** is enabled for the Netlify site and submit a test enquiry. Configure form notifications in Netlify to receive submissions at the intended business email address.

## Content and launch checks
- Confirm course availability, syllabi, fees, schedules and trainer assignments before publishing.
- Add founder and associate mentor biographies only after details and permission are confirmed.
- Add approved company registration, policy and legal details only after verification.
- Test the contact form and all navigation routes on the Netlify deploy preview before connecting or changing the production domain.
