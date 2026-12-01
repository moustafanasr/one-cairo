# One Cairo Trading — website concept

A responsive static front-end based on the selected Contemporary Hybrid design: a cinematic navy hero, diagonal business division cards, sector selector, resource center, contact CTA and footer. English and Arabic (RTL) are supported.

## Preview locally
Open `index.html` directly, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000/`.

## Publish on GitHub Pages
1. Create a repository on GitHub.
2. Upload **the contents of this folder** (index.html, assets/, README.md, .nojekyll) to the repository root and commit to `main`.
3. Open Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.
4. When GitHub Pages finishes deployment, share the URL provided in Settings → Pages with the client.

All local asset paths are relative, so project Pages URLs work. No build or Node installation is required.

## Motion and compatibility
- GSAP 3.12.5 + ScrollTrigger: hero entrance and scroll reveals (jsDelivr).
- Anime.js 3.2.2: sector transition (jsDelivr).
- `assets/js/polyfill.js`: lightweight DOM/dialog compatibility helpers; no external polyfill service.
- `assets/js/animate.js`: native Web Animations and IntersectionObserver fallback if CDN libraries do not load; honors reduced-motion preferences.

## Working interactions
- Mobile menu, anchor navigation, language switch with saved preference.
- Solution details, search and sector selection.
- Catalogue preview PDFs (selected pages only, not full catalogues).
- RFQ form opens a prefilled email or WhatsApp message; user must send it in the relevant app. No server, database, upload or automated email service.

## Content and imagery
This is a design preview, not a verified production catalogue. Original logo and business contact details were supplied by the client. Architectural reference imagery comes from the supplied LUMEN and JUNCTION brochures; mobility imagery comes from the supplied IM5 brochure. Lighting and hardware imagery come from the supplied LUMEN and VSTE brochures. Stone and generator tiles are illustrative crops from earlier generated design concepts. The sample PDFs are excerpts of the supplied DAWN, VSTE and LUMEN reference files. No ownership of pictured projects or official partnerships are claimed. Verify the business divisions, contact numbers, rights to publish reference images/catalogues, and product information before public launch. For a private client review, use access-controlled hosting if needed; GitHub Pages may be publicly accessible.

## Edit
- `index.html`: content and structure
- `assets/css/style.css`: responsive styling and design tokens
- `assets/js/main.js`: interaction, bilingual details and inquiries
- `assets/js/animate.js`: animations

## Preview QA
The rendered markup and local assets were exercised in Chromium via an in-memory test fixture (direct navigation was restricted in the build environment). Desktop 1440px, mobile 390px and desktop Arabic layout showed no horizontal overflow. Solution details, quote preselection, search, sector selector, catalogue dialog, language switch and mobile navigation passed interaction checks. CDN loading and actual external email/WhatsApp delivery could not be verified in this environment. The local motion fallback was tested instead.
