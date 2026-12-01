# One Cairo Trading — multi-page website

Static HTML, CSS and JavaScript website for client review. Preserves the approved navy/copper homepage with diagonal solution tiles. All paths are relative; no build step, package manager or server is necessary.

## Pages (40 HTML files)
- Home, About Us, Solutions, Product & Opportunity Catalogue, Sectors, Project Applications, Resources, Contact, Privacy, 404 (10).
- 6 individual solution pages and 6 individual sector pages.
- 18 product/opportunity category detail pages (three per solution area).

The catalogue contains inquiry categories, not verified individual inventory or prices. Project images show reference applications, not verified One Cairo project deliveries. Company mission and vision text are proposed copy for client approval.

## Publish to the existing GitHub repository
1. Extract the ZIP. Upload the contents (not the containing folder) to the repository `moustafanasr/one-cairo` root. Preserve any unrelated repository files as necessary; replace the old website files with these updated versions.
2. Commit to the branch configured for Pages (typically `main`).
3. GitHub → Settings → Pages → Deploy from a branch → main / (root). The expected project URL is `https://moustafanasr.github.io/one-cairo/` if Pages is enabled and no custom domain is configured.
4. Test the published URL, navigation, filters, language and inquiry form. No deployment has been performed as part of this delivery.

## Local preview
Open `index.html` or serve the folder with `python -m http.server 8000` and visit `http://localhost:8000/`.

## Functionality
Responsive navigation and active section indicators, English/Arabic RTL toggle (local browser preference), global search for solution and category pages, catalogue search and filters, links to detail pages, RFQ modal with preselected solution, contact page form, PDF preview/download links, call/email/WhatsApp and map links. Forms prepare a message in an email or WhatsApp app; the user sends it there. No backend, automated email, database, analytics, payment or upload is configured.

## Motion
GSAP 3.12.5 / ScrollTrigger and Anime.js 3.2.2 via CDN; local lightweight polyfills and native animation fallback; respects reduced-motion preferences. CDN access and external service delivery require testing on actual hosting.

## Content / permissions
Original business contact details and logo were supplied by the client. Images from the supplied LUMEN, JUNCTION, IM5 and VSTE references and illustrative generated stone/generator imagery are included for review. DAWN, VSTE and LUMEN PDFs are selected excerpts. Confirm actual business scope, approved product specifications, availability, project ownership, partnerships, privacy notice, and publication rights before public commercial use. Do not present reference projects or manufacturers as One Cairo's own portfolio or authorized partners. GitHub Pages may be publicly accessible.

## Verification
All 40 HTML pages checked for duplicate IDs and local link/asset targets. Representative 13 desktop and 8 mobile templates rendered with Chromium using inline local fixtures (direct navigation blocked by environment). Product filters, quote preselection, global search result targets, mobile menu and Arabic switch checked. Actual hosted routing, CDN delivery, persistence across navigation, and external messaging are not verified here. JavaScript syntax checked.
