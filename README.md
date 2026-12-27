# CRAVE — Food Ordering & Delivery

A mobile-first food-ordering web app prototype built with HTML, CSS and vanilla JavaScript. It runs without a build step, paid API, backend account or secret credentials.

## Run the project

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. For local hosting, you can also use VS Code Live Server or any simple static file server.

No package installation or build command is required.

## Features

### Discover and menu
- Responsive landing page and food catalogue with 12 sample dishes.
- Category filters, live text search and sorting by popularity, price or name.
- Dish detail view, food imagery, prices, descriptions, sample ratings and estimated preparation times.
- Save/unsave favourites.

### Bag and checkout
- Add items to bag and increase/decrease quantities.
- Live item count, subtotal, illustrative delivery fee and total.
- Demo welcome code `FIRSTCRAVE` applies a 10% sample discount.
- Checkout form with required name, phone and delivery address validation.
- Demo order confirmation and local order history.
- Reorder, cancel and manually advance a clearly labelled demo order status.

### Profile and preferences
- Save customer name, email, phone and default address on this device.
- Light/dark appearance setting.
- Reset demo data with a confirmation step.
- First-visit onboarding and an in-app usage guide.

### Interaction and accessibility
- Mobile-first layout with narrow-screen support; test at 320px and wider.
- Responsive navigation, touch-friendly controls and horizontally scrollable categories.
- Keyboard access for buttons and forms; Tab, Shift+Tab, Enter, Space and Escape support.
- Visible focus styles, accessible labels, semantic headings, skip link and live status announcements.
- Dialog focus management, validation feedback, empty states, confirmation prompts and toast feedback.
- Reduced-motion preference support. Gestures are optional; visible buttons provide alternatives.

### Persistence
- Bag, saved dishes, profile, orders, theme and onboarding completion are cached in browser `localStorage`.
- Supabase email/password authentication is included. Signed-in users sync their CRAVE data to a private row in Supabase; Row Level Security restricts each account to its own row.
- Visitors who are not signed in can still use the local demo. Their data remains on that browser/device.

## Demo data and important limitations

This is not a live restaurant marketplace. Menu entries, prices, ratings, delivery fees and preparation estimates are illustrative. Food photos are loaded from Unsplash URLs and require an internet connection. Checkout does not charge a card, initiate a bank transfer, notify a restaurant, dispatch a rider or track a real delivery. Order status changes are manual demonstrations. Supabase sync stores each signed-in user's app data, but it does not make orders real restaurant orders. Do not use this prototype to collect real payment details or represent orders as fulfilled.

## Configure Supabase

1. Open the CRAVE Supabase project.
2. Open **SQL Editor** and create a new query.
3. Copy and run the complete contents of `supabase/schema.sql`.
4. In **Authentication → Providers → Email**, keep Email enabled. For a classroom demo, you may disable email confirmation while testing; for a real service, keep confirmation enabled and configure the email provider.
5. Open the deployed CRAVE website, choose **Profile**, then use **Cloud account** to create an account or sign in.
6. Test with two separate accounts to confirm each user sees only their own saved data.

The browser uses the Supabase project URL and publishable key in `supabase.js`. A publishable key is intended for public browser use; database safety comes from the SQL Row Level Security policies. Never put a Supabase secret/service-role key in this repository.

## Deploy with GitHub Pages

1. Push the project files to the repository's `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and the `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish, then open the HTTPS URL shown in Pages settings.

A static host is sufficient; there is no build command or output directory.

## Project files

- `index.html` — page structure, navigation, catalogue regions, dialogs and forms.
- `styles.css` — visual system, responsive layouts, themes, focus states and reduced-motion rules.
- `app.js` — menu data, rendering, filtering, bag, checkout, orders, profile, settings and local persistence.
- `assets/crave-logo.svg` — CRAVE logo.
- `assets/favicon.svg` — browser icon.
- `TESTING.md` — manual test plan and acceptance checklist.

## Future production requirements

A production service would need a trusted backend and database, authentication, server-side order validation, role-based restaurant/admin tools, real delivery operations, and a payment provider integrated securely on the server. Add database access policies and never place private API keys or payment secrets in browser code.
