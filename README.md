# Ms. B’s Sweets

A responsive, static website for Joanne Burneson and Claire Collier. Brand direction follows their existing blue gingham, cream, floral, and bow design. Location copy is intentionally **“Based in Springdale, Arkansas.”**

## Preview locally

Run `npm run dev`, then open <http://127.0.0.1:4173>. No dependencies or build step are required. Run `npm run check` for the JavaScript syntax check.

## Ordering

The order form prepares a request for the visitor to review. “Open email app” opens their email client with the request addressed to `order.ms.bs.sweets@gmail.com`. They send it themselves. The site does not submit orders, take payments, store customer details, or confirm availability. A copy option is also provided. The email address remains available without JavaScript.

## Content and assets

- `index.html`: page copy, accessible menu and prices, both social links, search metadata, and order form.
- `css/styles.css`: responsive styles based on the existing visual identity.
- `js/main.js`: mobile navigation, menu filters, and email preparation.
- `assets/images/`: the user-supplied 1080 × 1080 logo, plus the original menu and baking photographs sourced from the business’s supplied public Facebook and Instagram pages. See `ASSET-SOURCES.md`.

The displayed menu comes from their posted menu; confirm that pricing and products are still current before launch. Pickup arrangements, lead times, delivery area, hours, and phone number have not been supplied, so the website does not state them. The about copy is a proposed introduction for the owners to review.

## Hosting

Compatible with GitHub Pages from `main` → `/ (root)`. The existing `CNAME` is `ms-bs-sweets.com`; `.nojekyll` avoids unnecessary Jekyll processing. Hosting settings and DNS are managed separately from the source. Pushing to this repository can trigger publication if GitHub Pages is already enabled; confirm the menu and prices with the bakers before launch.
