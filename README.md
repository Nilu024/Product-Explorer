# 🛍 Product Explorer v2 — Enterprise Edition

A premium, production-grade React application showcasing modern frontend architecture: Redux Toolkit, TanStack Query, Framer Motion, and Tailwind CSS.

---

## ✨ Feature Highlights

| Category | Feature |
|----------|---------|
| **Stack** | React 18 · Redux Toolkit · TanStack Query · Framer Motion · Tailwind CSS v3 |
| **UX** | Premium animated splash screen on first visit |
| **UX** | Heart micro-animation + floating heart + toast notification on favorite |
| **UX** | Hover-overlay action buttons (Details / Buy Now) with animated coming-soon modal |
| **Filters** | Desktop sidebar with multi-select checkboxes, mobile slide-over sheet |
| **Search** | Debounced (500ms) search via Redux, live result counter |
| **Sort** | 5 sort options managed in Redux |
| **Pagination** | Desktop: smart paginator with ellipsis; Mobile: infinite scroll |
| **Data** | TanStack Query with 5-min stale time, 30-min cache, 2 retries |
| **State** | Redux Toolkit — favorites, theme, filters, modal all in separate slices |
| **Persistence** | Favorites (id + name) and theme saved to localStorage |
| **Dark Mode** | System preference detected on load, toggle stored in localStorage |
| **Responsive** | Mobile (360px) · Tablet · Desktop (1280px) |

---

## Architecture

```
src/
├── app/store.js                       Redux store (4 slices)
├── features/
│   ├── favorites/favoritesSlice.js    Toggle, persist {id, name} to localStorage
│   ├── theme/themeSlice.js            Dark/light, system pref, localStorage
│   ├── filters/filtersSlice.js        Search, multi-category, sort, page, sidebar
│   └── modal/modalSlice.js            Feature coming-soon modal state
├── hooks/
│   ├── useDebounce.js
│   └── useProcessedProducts.js        TanStack Query + Redux filter/sort/paginate
├── services/productService.js
├── utils/helpers.js
├── components/
│   ├── splash/SplashScreen.jsx        Animated logo reveal
│   ├── layout/Header.jsx              Sticky nav + tab switcher
│   ├── filters/FilterSidebar.jsx      Desktop sidebar + mobile slide-over
│   ├── ui/SearchBar.jsx
│   ├── ui/ProductGridSkeleton.jsx
│   ├── ui/FeatureModal.jsx            Coming-soon dialog
│   ├── product/ProductCard.jsx        Glassmorphism + zoom + micro-animations
│   ├── product/ProductGrid.jsx        Desktop pagination + mobile infinite scroll
│   └── favorites/FavoritesPage.jsx
├── pages/CatalogPage.jsx
├── App.jsx
├── index.js
└── index.css
```

---

## Setup & Run

```bash
npm install
npm start       # http://localhost:3000
npm run build   # production bundle
```

No .env required — API URL is in src/services/productService.js.

---

## State Management

Redux slices:
- favorites  { items: [{id, name}] }  <- localStorage
- theme      { isDark: bool }          <- localStorage
- filters    { searchQuery, selectedCategories[], sortOption, currentPage, sidebarOpen }
- modal      { open, type, productName }

TanStack Query: ['products'] key, staleTime 5min, gcTime 30min

---

React 18 · Redux Toolkit · TanStack Query v5 · Framer Motion · Tailwind CSS v3 · Lucide React
# Product-Explorer
