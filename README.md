# Agnidhra Technologies — Website

A responsive React + Vite + TypeScript website for Agnidhra Technologies.

## Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS 4 (Vite plugin)
- React Router
- Lucide icons
- Netlify static hosting

## Local development
Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run typecheck
npm run build
npm run preview
```

The Netlify configuration publishes `dist` and includes an SPA fallback for client-side routes.

## Contact form
The contact form is currently configured to submit through FormSubmit to the general enquiries email. The first submission may require email activation/confirmation from FormSubmit before enquiries are delivered. Replace this with a preferred form provider or serverless endpoint before launch if required.

## Content accuracy
Only confirmed programmes and mentor profiles should be advertised as available. Update programme details, delivery commitments and mentor biographies before publishing.
