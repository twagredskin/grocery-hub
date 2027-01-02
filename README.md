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
- **Food photography:** all recipes receive a small representative meal photo. The app matches photos from TheMealDB's public recipe-photo API (with source attribution) and uses four existing Unsplash photos as fallback. Photo content may differ from a recipe's actual dish; images require internet and are not included in offline cache.
- **Data is browser-local:** Dad and Brother can open the same website on their own devices and keep separate data automatically. On one shared browser, use the profile selector to keep named users' groceries, favorites, plans, budgets and prices separate. Profiles are NOT accounts, have no passwords, and do not sync automatically between devices. Backup and restore are available under Settings. Do not commit personal backups into this public repository.
- **Cloud user accounts/sync, real-time coupon clipping, store checkout, automatic monthly price updates, and URL-based recipe import** need integration/permissions or additional development.
- **Custom recipes:** use the existing ingredient catalog and its units; new unique ingredients require catalog development.
- Recipes are planning ideas, not professionally tested culinary instructions. Check food safety temperatures, ingredient labels and cooking completeness.

## Maintain
- `index.html`, `profiles.js`: app shell and local data-profile switching.
- `recipes.js`, `recipes-expanded.js`: ingredient catalog and 250 recipe entries.
- `planner.js`: planning engine with price overrides.
- `meal-ui.js`, `meal-discovery.js`, `meal-photos.js`: screens and discovery.
- `app-extras.js`: custom recipes, price editor, backups and extra grocery/budget tools.
- `prices.json`: base estimate snapshot; don't relabel unverified prices as verified.
- `manifest.webmanifest`, `sw.js`: home screen/offline support.

Run unit/regression tests with `node tests/smoke.cjs`. A separate GitHub Actions browser workflow uses Chromium/Playwright to test the main user journey. See Actions for the latest results.

## Backup privacy
Settings → Download full backup. The downloaded JSON includes local grocery and purchase history. Keep it private. Restore from Settings on another device to move data manually.

## Image attribution

Photo matches and thumbnails are provided by [TheMealDB](https://www.themealdb.com/) (public API) and selected representative photos from [Unsplash](https://unsplash.com/). They illustrate food categories; they are not guarantees of exact recipe appearance. TheMealDB usage is subject to its [terms](https://www.themealdb.com/terms_of_use.php).
