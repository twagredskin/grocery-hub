# Grocery Hub

A free, static, mobile-friendly grocery and dinner planning app built with HTML and JavaScript and hosted on GitHub Pages.

## Use the app
https://twagredskin.github.io/grocery-hub/

## What works
- 250 original starter dinner recipes with ingredients, basic cooking steps and servings.
- Meal discovery with swipe gestures on touchscreen and mouse; Love / Maybe / Dislike ratings.
- Dinner planning for 1–12 people and 1–14 days, with Savings / Balanced / Best Meals modes.
- Full-package ingredient purchase estimates; shared ingredients counted once across meals.
- Meal lock, swap, custom recipes and search/filter recipe library.
- Grocery list with checkout, receipt-based budget totals, pantry matching and export.
- Editable ingredient price overrides, import/export CSV and saved Goshen Meijer preference.
- Monthly spending chart and dated dinner plans.
- Full JSON backup and restore (including saved ratings, custom recipes and overrides).
- Home screen installability and offline app-shell caching after first successful online load.
- GitHub Actions regression smoke tests.

## Important limitations
- **Prices are estimates.** The saved Meijer prices are not verified Goshen checkout prices. There is no authorized automatic store-specific price sync; the user can update or import prices.
- **Nutrition and allergen checks are not validated.** The preferences screen excludes selected catalog ingredients, but does not account for cross-contact, hidden ingredients or substitutions. Do not use as a medical allergy checker.
- **Food photography:** four specifically matched meals now use free-to-use representative photos from Unsplash. The remaining meals use food illustrations. These online photos will not appear when offline.
- **Data is device-local:** localStorage is not automatically synced between phones/laptops. Backup and restore are available under Settings. Do not commit personal backups into this public repository.
- **Shared accounts, real-time coupon clipping, store checkout, automatic monthly price updates, and URL-based recipe import** need integration/permissions or additional development.
- **Custom recipes:** use the existing ingredient catalog and its units; new unique ingredients require catalog development.
- Recipes are planning ideas, not professionally tested culinary instructions. Check food safety temperatures, ingredient labels and cooking completeness.

## Maintain
- `index.html`: existing site shell and old modules.
- `recipes.js`, `recipes-expanded.js`: ingredient catalog and 250 recipe entries.
- `planner.js`: planning engine with price overrides.
- `meal-ui.js`, `meal-discovery.js`, `meal-photos.js`: screens and discovery.
- `app-extras.js`: custom recipes, price editor, backups and extra grocery/budget tools.
- `prices.json`: base estimate snapshot; don't relabel unverified prices as verified.
- `manifest.webmanifest`, `sw.js`: home screen/offline support.

Run unit/regression tests with `node tests/smoke.cjs`. A separate GitHub Actions browser workflow uses Chromium/Playwright to test the main user journey. See Actions for the latest results.

## Backup privacy
Settings → Download full backup. The downloaded JSON includes local grocery and purchase history. Keep it private. Restore from Settings on another device to move data manually.
