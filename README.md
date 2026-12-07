# WELLNESS INTER PRICESS

A responsive, GitHub Pages-compatible wellness storefront built with HTML, CSS and vanilla JavaScript.

## Project structure
- `index.html` — storefront shell and SEO metadata
- `assets/css/style.css` — responsive visual system
- `assets/js/config.js` — editable store settings and contact configuration
- `assets/js/products.js` — centralized product catalogue and categories
- `assets/js/app.js` — rendering, navigation, search, wishlist and cart

## Add real products
Edit `window.PRODUCTS` in `assets/js/products.js`. A commented product schema is provided. Use verified names, prices, images, stock and descriptions only. Place optimized product images in `assets/images/` and reference them with root-relative paths.

## Configure before launch
Update `assets/js/config.js` with verified contact details, social URLs, currency and checkout provider URL. Configure payment/order processing externally; GitHub Pages is static hosting and does not provide a backend.

The contact and newsletter forms are intentionally non-submitting until a provider is configured. Shipping, returns, privacy and terms pages clearly identify launch details that still need owner review.

## Deploy
The repository name is a GitHub Pages user site. Enable GitHub Pages from the `main` branch / root in repository Settings → Pages. The canonical URL is https://wellnessinterpricess.github.io/.

## Notes
- Cart and wishlist use browser localStorage.
- No real products, prices, reviews, certifications or medical claims are fabricated.
- Category/editorial photography uses remote Unsplash image URLs; replace with owned, optimized brand photography before launch.
