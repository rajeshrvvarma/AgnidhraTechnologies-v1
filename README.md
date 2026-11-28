# Agnidhra Technologies — Website

Responsive multi-page website for Agnidhra Technologies, positioned as a founder-led technical learning and delivery partner for educational institutions, training organisations and businesses.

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
Run these before treating a change as release-ready:

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

Netlify publishes the `dist` directory. The redirect in `netlify.toml` supports direct navigation to client-side routes.

## Website routes
- `/` — Home
- `/about` — About Agnidhra
- `/institutional-training` — Institutional solutions
- `/partnerships` — Training delivery partnerships
- `/programmes` — Capabilities and programme availability
- `/mentors` — Specialist network
- `/resources` — Learning resources status and topic suggestions
- `/contact` — Enquiry form and contact details
- `/privacy` — Privacy notice (working draft; legal review recommended)
- `/terms` — Website terms (working draft; legal review recommended)
- `/thank-you` — Enquiry confirmation; excluded from search indexing

Page titles, descriptions, canonical URLs and social metadata are updated by the route-level metadata component. The public sitemap is at `/sitemap.xml`; crawler rules are at `/robots.txt`.

## Enquiry form
The contact page uses Netlify Forms markup, including a static form declaration in `index.html` for build-time detection. Successful submissions are configured to redirect to `/thank-you`.

After deployment:
1. Confirm Netlify Forms is enabled for the site.
2. Submit a real test enquiry and confirm it appears in the Netlify Forms submissions list.
3. Configure form notifications to an email address that is monitored.
4. Check the confirmation redirect and verify that the submitted fields are captured correctly.
5. Review spam protection and notification delivery periodically.

The form has not been verified against the live Netlify site yet.

## Content and launch controls
- Do not publish programme fees, public batch dates, trainer assignments or fixed durations until they are confirmed.
- Do not publish founder or associate specialist names, biographies, credentials or affiliations until details are approved and verified.
- Do not imply permanent employees, a fixed mentor roster, placement guarantees or unverified client history.
- Keep the production domain and Netlify site configuration unchanged unless the owner explicitly approves a change.
- Review the privacy notice and website terms with an appropriate legal professional before relying on them as final legal documents.
- Confirm the enquiry process, business contact details and all public claims before launch.

## Release checklist
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Preview all routes, including direct URL refreshes on nested routes.
- [ ] Test mobile navigation and all contact links.
- [ ] Verify Netlify form submission, thank-you redirect and email notifications.
- [ ] Verify `/sitemap.xml`, `/robots.txt`, favicon and page-specific metadata after deployment.
- [ ] Check privacy/terms links and complete legal review.
- [ ] Confirm production domain and DNS remain unchanged.
