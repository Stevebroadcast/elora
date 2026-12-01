# ÉLORA — Luxury Jewelry E-commerce Concept

> *A little brilliance. A lasting impression.*

ÉLORA is a **fictional** fine-jewelry house, designed and built as a frontend portfolio project. No real products are sold, no payments are taken, and all brand history, testimonials and policies are clearly labelled concept writing.

## Stack

React 18 · Vite 5 · Tailwind CSS v4 · Framer Motion · Lucide React · React Router 6

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

`vercel.json` and `public/_redirects` (Netlify) are included so client-side routes work on refresh after deploying.

## Features

| Area | What works |
| --- | --- |
| Navigation | Sticky header, active states, accessible mobile drawer menu (focus trap, Esc to close) |
| Catalogue | 12 products across necklaces, earrings, rings and bracelets, 3 collections |
| Filtering | Category filter on the home page and collection pages, sort by price/name, URL-driven (`?category=rings&sort=price-asc`) |
| Product page | Gallery with thumbnails, options (size, finish, length, wrist), quantity, add to bag, wishlist, related products |
| Cart | Slide-over drawer, add/remove, quantity steppers, subtotal, free-shipping progress, persisted in `localStorage` |
| Wishlist | Save from any card or product page, dedicated page, persisted in `localStorage` |
| Search | Full-screen overlay, searches name/category/collection, accent-insensitive, plural tolerant, empty state |
| Checkout | Clearly labelled **demo**: blur-first validation, delivery options, order summary, no payment fields, honest confirmation |
| Forms | Newsletter and contact forms validate and say plainly that nothing is stored or sent |
| Pages | Home, All Jewelry, New Arrivals, 3 collection pages, Product, Wishlist, Checkout, Our Story, Contact, Client Care, 404 |
| Polish | Brand loader, page transitions, scroll reveals, image zoom on hover, image shimmer loading + graceful fallback, `prefers-reduced-motion` respected, per-page titles and meta descriptions |

## Project structure

```
src/
  components/   Navbar, AnnouncementBar, Hero, CollectionCard, FeaturedCollections,
                ProductCard, ProductGrid, CategoryFilter, BestSellers, ProductDetails,
                CartDrawer, SearchOverlay, Wishlist, BrandStory, Campaign, Testimonials,
                Newsletter, Footer, Button, SmartImage, QuantitySelector, Toast, Loader, Motion
  pages/        Home, Collection, Product, Checkout, WishlistPage, OurStory, Contact,
                ClientCare, NotFound
  data/         products.js, collections.js, images.js   ← edit the catalogue here
  context/      CartContext, WishlistContext, UIContext
  hooks/        useLocalStorage, usePageMeta, useOverlay
  utils/        format.js
```

### Adding a product

Add an object to `src/data/products.js`. Images are Pexels photo IDs: the number at the end of any Pexels photo URL (`pexels.com/photo/gold-bracelet-12124662/` → `12124662`). Every grid, filter, search and the cart pick it up automatically.

## Design system

Defined as Tailwind v4 `@theme` tokens in `src/index.css`.

- **Colour:** Ivory `#F8F5EF`, Cream `#EFE9DF`, Champagne Gold `#C6A56B` (hairlines/accents), a deeper gold `#8F6F3A` for accent text (passes contrast on ivory), Espresso `#29231F`.
- **Type:** Bodoni Moda (display, used large with italic accents) + Jost (body and tracked uppercase labels).
- **Motion:** one easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), slow fades and lifts, fill-sweep buttons. No glows or gradients beyond photo scrims.

## Image credits

All photography is from [Pexels](https://www.pexels.com) and used under the [Pexels License](https://www.pexels.com/license/) (free for commercial and non-commercial use, no attribution required). Photo IDs are listed in `src/data/images.js` and `src/data/products.js`. Before presenting the project publicly, it's worth opening the site once to confirm every photo still loads and suits its slot, since Pexels contributors can remove photos.

## Disclaimer

ÉLORA is not a real company. Testimonials are labelled samples, the checkout never collects payment details or creates orders, and the newsletter/contact forms do not send or store data.
