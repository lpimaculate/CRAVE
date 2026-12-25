# CRAVE — Food Ordering & Delivery

A responsive food ordering storefront prototype with an editorial restaurant-tech visual identity.

## Features
- Food discovery, category filters and search
- Product cards with images, descriptions, ratings and illustrative NGN prices
- Cart with add/remove and quantity controls
- Checkout form and demo order confirmation
- Order history
- Customer details saved locally
- Responsive desktop and mobile layouts

## Run
Open `index.html` in a browser or deploy the folder to GitHub Pages, Netlify or another static host.

## Important demo limitations
This is a front-end prototype. Prices, menu items, delivery estimates and order statuses are sample data. Checkout does not charge money, send orders to restaurants, or provide real-time driver tracking. User details and orders are stored in browser localStorage and are not synced between devices. Do not collect real customer/payment information with this version.

## Production upgrades
For a real service, connect Supabase Auth and a database for profiles, restaurants, menu items, carts and orders. Add Row Level Security so customers can access only their own orders. Use a trusted payment provider through a secure server-side integration; never store card details or payment secrets in frontend code. Add a restaurant/admin dashboard and a delivery status workflow before presenting the service as live.
