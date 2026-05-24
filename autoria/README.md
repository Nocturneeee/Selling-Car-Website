# autoria — Car Marketplace Frontend

A production-ready React + Tailwind CSS frontend for a car marketplace, built to consume a custom Node.js REST API.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| Fonts | DM Sans (Google Fonts) |

## Project Structure

```
src/
├── services/
│   └── api.js              # ← All API calls. Swap mock → real fetch() here
├── hooks/
│   └── index.js            # useAsync, useSearchFilters, useCarousel
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── BestSellingSection.jsx
│   │   ├── CategoryGrid.jsx
│   │   ├── PopularSection.jsx
│   │   ├── BlogSection.jsx
│   │   └── BrandsSection.jsx
│   └── ui/
│       ├── CarCard.jsx
│       ├── CarCarousel.jsx
│       └── SearchForm.jsx
└── App.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Connecting to Your Node.js Backend

All data fetching lives in `src/services/api.js`. Each function currently returns `Promise.resolve(mockData)`.

**To go live**, replace the Promise with a real fetch call:

```js
// Before (mock):
export async function fetchBestSellingCars() {
  return Promise.resolve(MOCK_BEST_SELLING);
}

// After (real API):
export async function fetchBestSellingCars() {
  const res = await fetch(`${API_BASE_URL}/cars?sort=best-selling`);
  if (!res.ok) throw new Error('Failed to fetch cars');
  return res.json();
}
```

### Expected API Endpoints

| Function | Method | Endpoint |
|----------|--------|----------|
| `fetchBestSellingCars()` | GET | `/api/cars?sort=best-selling` |
| `fetchMostVisitedCars()` | GET | `/api/cars?sort=most-visited` |
| `fetchPopularCars(location)` | GET | `/api/cars?sort=popular&location=kyiv` |
| `searchCars(filters)` | GET | `/api/cars/search?brand=ford&priceRange=...` |
| `fetchBodyTypes()` | GET | `/api/body-types` |
| `fetchBlogPosts(limit)` | GET | `/api/blog?limit=2` |
| `fetchPopularBrands()` | GET | `/api/brands?featured=true` |
| `fetchAllBrands()` | GET | `/api/brands` |
| `fetchSearchOptions()` | GET | `/api/search-options` |
| `fetchListingsCount()` | GET | `/api/listings/count` |

### Environment Variables

Copy `.env.example` to `.env.local` and set your backend URL:

```bash
VITE_API_URL=http://localhost:3001/api
```

## SEO Notes

- Every section uses semantic HTML (`<section>`, `<article>`, `<nav>`, `<main>`)
- Headings follow a strict hierarchy (h1 in Hero, h2 per section, h3 in cards)
- The search form uses `role="search"` and proper `<label>` associations
- All images have meaningful `alt` text; decorative elements use `aria-hidden`
- Skip-to-content link is present for keyboard users

## Migrating to Next.js App Router

1. Move `src/App.jsx` content into `app/page.jsx`
2. Make each section a `async` Server Component and call the API service directly (no `useEffect`)
3. Export `metadata` from `page.jsx` for SEO title/description
4. Use `next/image` for automatic image optimization
5. Set `NEXT_PUBLIC_API_URL` instead of `VITE_API_URL`

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview production build locally
```
