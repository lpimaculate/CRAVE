# CRAVE — Manual QA & Assignment Test Checklist

Record each result as **Pass**, **Fail** or **Not tested** on the device/browser used. Do not mark a test as passed until it has actually been performed.

## A. Launch and layout
- [ ] Open `index.html` locally or the published HTTPS site.
- [ ] Confirm the logo, favicon, hero image and page title appear.
- [ ] Test viewport widths: 320px, 360px, 375px, 414px, 768px, 1024px and desktop.
- [ ] Confirm no unintended horizontal page overflow at each width.
- [ ] Confirm header, category row, menu cards, bag and footer remain usable on mobile.
- [ ] Check food images; confirm layout remains usable if an image fails to load.
- [ ] Check light and dark theme contrast and text visibility.

## B. Onboarding and navigation
- [ ] First visit shows onboarding.
- [ ] Next, Back, Skip and Start exploring work.
- [ ] Swipe onboarding left/right works where touch is available; visible controls also work.
- [ ] Returning visit does not show onboarding again unless demo data is reset.
- [ ] Discover, My orders, Saved and Guide navigation work.
- [ ] Browser Back/Forward updates the active view correctly.
- [ ] Skip-to-content link is reachable by keyboard.

## C. Menu discovery
- [ ] All 12 menu items render.
- [ ] Each category filter returns the correct items.
- [ ] Search filters as text is entered and the empty state appears for no matches.
- [ ] Sorting by price low/high and name changes the order correctly.
- [ ] Dish detail view shows the selected item's details and correct price.
- [ ] Add to bag from a menu card and detail view works.
- [ ] Save/unsave works and Saved view updates immediately.

## D. Bag and checkout
- [ ] Bag count updates after adding items.
- [ ] Increase/decrease quantity works; zero quantity removes the item.
- [ ] Subtotal, delivery estimate and total recalculate correctly.
- [ ] Empty bag message appears and checkout is disabled when empty.
- [ ] Valid code `FIRSTCRAVE` applies 10%; invalid code gives feedback.
- [ ] Checkout blocks missing/invalid name, phone and address.
- [ ] A valid checkout creates an order and clears the bag.
- [ ] Checkout clearly states that no real payment is collected.

## E. Orders
- [ ] Empty order state appears before placing an order.
- [ ] New order appears in My orders with items, total, date and address.
- [ ] Advance demo status moves through the available statuses.
- [ ] Cancel demo order requires confirmation and removes the order.
- [ ] Order again adds the original items to the bag.

## F. Profile, settings and persistence
- [ ] Profile details save and prefill checkout.
- [ ] Light/dark mode changes the interface and persists after refresh.
- [ ] Bag, saved items, profile and order history persist after refresh.
- [ ] Reset demo data asks for confirmation and clears local demo data.
- [ ] Reset allows onboarding to appear again after reload.

## G. Accessibility and interaction
- [ ] Navigate main controls using Tab and Shift+Tab.
- [ ] Activate buttons with Enter and Space.
- [ ] Escape closes open dialogs and the bag drawer.
- [ ] Focus remains visible and dialogs receive focus when opened.
- [ ] Required fields announce validation errors.
- [ ] Touch targets are comfortable on a phone.
- [ ] Reduced-motion preference is respected.
- [ ] Important actions are available through visible buttons; no action depends only on swiping.

## H. Browser console and regression
- [ ] Check browser console for JavaScript errors on initial load.
- [ ] Check console after filtering, searching, adding/removing items and checkout.
- [ ] Refresh after placing an order; confirm saved local data remains.
- [ ] Test with localStorage unavailable or full; app should provide feedback where possible.
- [ ] Test at least one current iOS Safari and one desktop browser if available.

## Test record

- Tester:
- Date:
- Device and browser:
- Viewport size(s):
- Passed:
- Failed:
- Not tested:
- Notes / screenshots:

**Important:** A checklist is a test plan, not evidence that tests have passed. Attach screenshots or recordings from the actual device/browser used for assessment.
