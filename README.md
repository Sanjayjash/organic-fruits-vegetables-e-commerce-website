# 🌿 GreenBasket — Organic Fruits & Vegetables E-Commerce

A modern, fully-featured e-commerce website for organic produce built with React + Vite.

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI library |
| **Vite** | Build tool & dev server |
| **React Router v6** | Client-side routing |
| **Zustand** | State management (cart, wishlist) |
| **TailwindCSS** | Utility-first styling |
| **Lucide React** | Icons |
| **clsx** | Conditional class names |

## Features

- 🏠 **Home Page** — Hero, featured products, categories, testimonials, newsletter CTA
- 🛒 **Shop Page** — Filter by category, search, price range, sort; active filter chips
- 📦 **Product Detail Page** — Image gallery, add to cart, wishlist, tabs (details/benefits/delivery), related products
- 🛍️ **Cart** — Drawer + full cart page; quantity controls, promo code input, free delivery threshold
- 💳 **Checkout** — 3-step form (Shipping → Payment → Review) with full validation
- ✅ **Order Success** — Confirmation page with order number
- 🌿 **About Page** — Mission, values, team, timeline, certifications
- 📞 **Contact Page** — Contact form with validation, FAQ accordion
- 🔍 **Search** — Navbar search with URL params, sidebar in-page search
- ❤️ **Wishlist** — Persisted to localStorage via Zustand
- 📱 **Fully responsive** — Mobile-first, works on all screen sizes
- ♿ **Accessible** — ARIA labels, keyboard navigation, focus management

## Project Structure

```
src/
├── components/
│   ├── cart/          # CartDrawer
│   ├── layout/        # Navbar, Footer, Layout
│   ├── products/      # ProductCard, ProductGrid
│   └── ui/            # Badge, StarRating, SectionHeader
├── data/
│   └── products.js    # All product data + helpers
├── pages/
│   ├── HomePage.jsx
│   ├── ShopPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── OrderSuccessPage.jsx
│   ├── AboutPage.jsx
│   ├── ContactPage.jsx
│   └── NotFoundPage.jsx
├── store/
│   ├── cartStore.js     # Cart state (Zustand + persist)
│   └── wishlistStore.js # Wishlist state
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Product Catalog

- **18 products** across 5 categories: Fruits, Vegetables, Herbs & Greens, Seasonal, Bundles
- Each product includes: price, rating, reviews, origin, certifications, benefits, images
- Bundle products include contents list
- Sale/seasonal/badge system with discount calculation
