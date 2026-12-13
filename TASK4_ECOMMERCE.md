# Task 4: E-Commerce Catalog and Shopping Cart

Folder: `task4-ecommerce-store/`

## Required features
- Products from `https://fakestoreapi.com/products`
- Cards with image, title, rating, price and badge
- Category filters: Electronics, Jewelry, Clothing (men's and women's combined)
- Product search
- Slide-out cart drawer with count badge in the navbar
- `addToCart()`, `removeFromCart()`, `updateQuantity()`, `calculateTotal()`
- Subtotal, tax, shipping and total
- Cart kept after reload
- Simulated checkout modal with order confirmation
- Responsive CSS Grid

## Extra features (after required ones pass)
- **Free shipping progress bar** in the cart
- Sort by price or rating
- Wishlist saved in `localStorage`
- Product quick-view modal

## Price rules (demo values, keep in one config file)
- FakeStoreAPI prices shown in USD
- Tax 8%
- Shipping $5.99; free when subtotal is $100 or more; $0 for an empty cart
- Calculate in cents to avoid rounding errors
- Badge "Top rated" when rating is 4.5 or higher

## UI and UX
Style reference: Apple Store (layout ideas only, original design).
- Sticky navbar: name, search, wishlist, cart
- Category chips and sort menu
- Grid: 1 column on phones, 2 to 4 on larger screens
- Images contained in equal boxes
- Skeleton cards while loading
- Drawer closes with Escape or backdrop; focus stays inside while open
- Checkout form: name, email, address; labelled "Demo, no payment taken"
- No card number fields

## Components
`Navbar`, `CategoryFilter`, `ProductGrid`, `ProductCard`, `CartDrawer`, `CartItem`,
`OrderSummary`, `CheckoutModal`, `StatusMessage`

## Edge cases
API down (retry button), no search results, quantity below 1, maximum quantity 10,
corrupted stored cart, invalid checkout fields.

## Tests
All cart functions, totals and shipping threshold, filters, search, persistence, checkout validation.

## Done when
Every item above works and the definition of done in `PRD.md` is met.
