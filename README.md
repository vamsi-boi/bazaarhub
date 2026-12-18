# 🛒 BazaarHub — Your Marketplace, Reimagined

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A modern, responsive e-commerce frontend built with **React.js**, **Vite**, and **Tailwind CSS**. Features a complete shopping experience from browsing to checkout — inspired by large-scale Indian e-commerce platforms but with an **original brand identity and design**.

There is no backend of its own: product data comes from the public DummyJSON API, and the cart, wishlist, orders and login are stored in the browser with LocalStorage. Login and payments are simulated.

[🚀 Getting Started](#getting-started) · [🗺️ Pages](#pages) · [✨ Features](#features) · [🛠️ Tech Stack](#tech-stack)

</div>

---

## 🗺️ Pages

| Home Page | Product Listing | Product Details |
|:---------:|:---------------:|:---------------:|
| Hero banner, categories, deals | Filters, sorting, pagination | Gallery, reviews, buy now |

| Shopping Cart | Checkout | Order Confirmation |
|:------------:|:--------:|:------------------:|
| Quantity controls, delivery progress | 3-step flow | Success animation |

---

## ✨ Features

### 🛍️ Core Shopping
- **Dynamic Product Catalog** — Loads products from the DummyJSON API (the listing page loads the first 100 and filters them in the browser)
- **Advanced Search** — Live search with suggestions, search history, and debouncing
- **Category Filtering** — Browse 24 product categories
- **Smart Filters** — Filter by price range, rating, and category
- **Sorting** — Price (low/high), rating, discount, newest
- **Pagination** — 12 products per page with page navigation

### 🛒 Cart & Checkout
- **Cart Management** — Add, remove, update quantities with stock limits
- **Price Summary** — Real-time subtotal, discount, delivery charge, and total
- **Delivery Logic** — FREE delivery on orders ≥ ₹1,000 (₹50 charge below)
- **Delivery Progress Bar** — Visual progress toward free delivery with dynamic messages
- **Multi-Step Checkout** — Address → Order Summary → Payment
- **Dummy Payments** — Cash on Delivery, UPI, Card, Wallet (demo mode)
- **Order Confirmation** — Animated success page with order ID and delivery estimate

### ❤️ Wishlist
- Add/remove products from wishlist
- Move wishlist items directly to cart
- Persistent across sessions (LocalStorage)

### ⚖️ Product Comparison
- Compare up to 3 products side-by-side
- Highlights best value in each comparison row
- Floating compare bar with quick access

### 🔥 Unique Features
| Feature | Description |
|---------|-------------|
| **Smart Deal Indicators** | 🔥 Hot Deal · ⚡ Limited Offer · ⭐ Top Rated · 💎 Best Value |
| **Free Delivery Progress** | Visual progress bar: "₹750 / ₹1,000 — Add ₹250 more for FREE delivery 🚚" |
| **Recently Viewed** | Tracks last 10 viewed products, displayed on home page |
| **Product Comparison** | Compare price, rating, brand, stock across 2-3 products |

### 👤 User Account
- Simulated login/register (LocalStorage-based)
- Profile management (name, email, phone)
- Saved addresses
- Order history with expandable details

### 🎨 UI/UX
- **Premium Design** — Glassmorphism navbar, gradient accents, rounded cards
- **Animations** — Fade-in, slide-up, bounce, shimmer skeletons, confetti
- **Responsive** — Mobile, tablet, and desktop optimized
- **Mobile Bottom Nav** — Home, Shop, Wishlist, Cart, Profile
- **Toast Notifications** — Stylized feedback for all actions
- **Loading States** — Skeleton loaders for all data-fetched sections
- **Empty States** — Friendly illustrations for empty cart, wishlist, orders
- **404 Page** — Animated gradient text with navigation options

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS v4** | Utility-first styling |
| **React Router v7** | Client-side routing |
| **Context API** | State management (Cart, Wishlist, Auth, Compare) |
| **react-hot-toast** | Toast notifications |
| **DummyJSON API** | Product data |
| **LocalStorage** | Data persistence (cart, wishlist, orders, user, addresses) |

---

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx          # Sticky nav with search, cart badge, mobile bottom nav
│   ├── Footer.jsx          # 4-column footer with newsletter
│   ├── ProductCard.jsx     # Product card with deal badges, wishlist, compare
│   ├── ProductGrid.jsx     # Responsive grid with loading/error/empty states
│   ├── SearchBar.jsx       # Debounced search with live suggestions
│   ├── CategoryCard.jsx    # Category card with emoji icons
│   ├── CartItem.jsx        # Cart item with quantity controls
│   ├── PriceSummary.jsx    # Price breakdown with delivery progress
│   ├── DeliveryProgressBar.jsx  # Free delivery progress visualization
│   ├── CompareModal.jsx    # Floating compare bar
│   └── Loader.jsx          # Skeleton cards, spinners, page loaders
│
├── pages/               # Route-based pages
│   ├── Home.jsx            # Hero, categories, featured, deals, trending
│   ├── Products.jsx        # Listing with filters, sorting, pagination
│   ├── ProductDetails.jsx  # Gallery, reviews, related products
│   ├── Cart.jsx            # Cart with sticky price summary
│   ├── Wishlist.jsx        # Wishlist grid with move-to-cart
│   ├── Checkout.jsx        # 3-step checkout flow
│   ├── OrderSuccess.jsx    # Animated order confirmation
│   ├── Orders.jsx          # Order history with expandable cards
│   ├── Profile.jsx         # Login/register + user dashboard
│   ├── Compare.jsx         # Side-by-side product comparison
│   └── NotFound.jsx        # 404 page
│
├── context/             # React Context state management
│   ├── CartContext.jsx     # Cart state, delivery calculations
│   ├── WishlistContext.jsx # Wishlist state with persistence
│   ├── AuthContext.jsx     # Simulated authentication
│   └── CompareContext.jsx  # Product comparison state
│
├── services/            # API layer
│   └── productApi.js       # DummyJSON API with USD→INR conversion
│
├── utils/               # Utility functions
│   ├── delivery.js         # Delivery charge logic & price formatting
│   └── storage.js          # LocalStorage CRUD operations
│
├── App.jsx              # Router + context providers + layout
├── main.jsx             # Entry point
└── index.css            # Tailwind v4 + custom design system
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/vamsi-boi/bazaarhub.git
cd bazaarhub

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 💰 Delivery Charge Logic

| Condition | Delivery Charge | Example |
|-----------|----------------|---------|
| Order ≥ ₹1,000 | **FREE** 🎉 | ₹1,250 → Delivery: ₹0 → Total: ₹1,250 |
| Order < ₹1,000 | **₹50** | ₹750 → Delivery: ₹50 → Total: ₹800 |

Dynamic message in cart: *"Add ₹250 more to get FREE delivery 🚚"*

---

## 🛤️ Complete Shopping Flow

```
🏠 Home → 🔍 Search/Browse → 📦 Product Details → 🛒 Add to Cart →
❤️ Wishlist → 🛒 Cart (delivery progress) → 💳 Checkout (3 steps) →
🎉 Order Confirmation → 📋 My Orders
```

---

## 🎨 Brand Identity

| Element | Value |
|---------|-------|
| **Name** | BazaarHub |
| **Tagline** | "Your Marketplace, Reimagined" |
| **Primary** | Deep Teal (`#0D9488` → `#14B8A6`) |
| **Secondary** | Warm Amber (`#F59E0B` → `#FBBF24`) |
| **Accent** | Soft Rose (`#F43F5E`) |
| **Typography** | Inter + Plus Jakarta Sans |

---

## 📝 API Reference

Uses [DummyJSON](https://dummyjson.com/) — a free fake REST API.

| Endpoint | Description |
|----------|-------------|
| `GET /products?limit=12&skip=0` | Paginated products |
| `GET /products/{id}` | Single product |
| `GET /products/search?q={query}` | Search products |
| `GET /products/categories` | All categories |
| `GET /products/category/{slug}` | Products by category |

Prices are converted from **USD → INR** (×83) for the Indian e-commerce experience.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open a pull request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ by [vamsi-boi](https://github.com/vamsi-boi)**

⭐ Star this repo if you found it useful!

</div>
