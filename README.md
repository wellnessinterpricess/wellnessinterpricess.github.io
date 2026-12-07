# WELLNESS INTER PRICESS — Agriculture & Farming Store

Responsive static storefront built with HTML, CSS and vanilla JavaScript for GitHub Pages.

## Structure
- \`index.html\` — SEO-ready storefront entry
- \`404.html\` — GitHub Pages route fallback for product/category pages
- \`assets/css/style.css\` — responsive agriculture storefront styling and motion
- \`assets/js/config.js\` — brand, support, social and order configuration
- \`assets/js/products.js\` — centralized products, categories and crops
- \`assets/js/app.js\` — navigation, catalogue, product details, cart, wishlist and content pages
- \`sitemap.xml\`, \`robots.txt\` — search indexing basics

## Catalogue is demo-only
The initial catalogue contains explicitly marked DEMO listings with no price and disabled purchasing. Replace these with verified products, real photos, supplier/brand details, pack sizes, accurate descriptions, stock and prices before making products available for sale. Do not use unverified claims, product efficacy promises, customer reviews or copied supplier listings.

## Demo features
- Product/category/crop discovery, search and sorting
- Local browser cart and wishlist
- Product detail pages and responsive mobile navigation
- Farm profit calculator using visitor-entered figures (not live mandi prices)
- Animated section reveals and reduced-motion support

## Before taking orders
1. Add official customer support phone, WhatsApp, email and social URLs in \`assets/js/config.js\`.
2. Replace demonstration products in \`assets/js/products.js\`.
3. Add accurate delivery, returns, privacy and terms information.
4. Connect a real checkout/payment/order system. GitHub Pages is static hosting and does not provide a secure order database or payment processing.
5. Confirm product registration, labels and legal compliance for any crop-protection products.

## Deploy
GitHub repository Settings → Pages → Deploy from branch → \`main\` → \`/(root)\`.
