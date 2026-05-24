/**
 * API Service Layer
 * 
 * All functions return Promises wrapping mock data.
 * To connect to a real Node.js backend, replace:
 *   Promise.resolve(mockData)
 * with:
 *   fetch(`${API_BASE_URL}/endpoint`, { ...options }).then(r => r.json())
 */

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_BEST_SELLING = [
  {
    id: 1,
    brand: 'BMW',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg',
    model: '5 Series',
    year: 2021,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=180&fit=crop',
    offersCount: null,
    category: 'Sedan',
    slug: 'bmw-5-series',
  },
  {
    id: 2,
    brand: 'Chevrolet',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Chevrolet_logo.svg',
    model: 'Express Cargo',
    year: 2020,
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=300&h=180&fit=crop',
    offersCount: 4651,
    category: 'Van',
    slug: 'chevrolet-express-cargo',
  },
  {
    id: 3,
    brand: 'Toyota',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_carlogo.svg',
    model: 'Prius AWD',
    year: 2022,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=300&h=180&fit=crop',
    offersCount: null,
    category: 'Sedan',
    slug: 'toyota-prius-awd',
  },
  {
    id: 4,
    brand: 'Ford',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg',
    model: 'F-150',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300&h=180&fit=crop',
    offersCount: null,
    category: 'Pickup',
    slug: 'ford-f-150',
  },
];

const MOCK_POPULAR_CARS = [
  {
    id: 5,
    brand: 'Honda',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg',
    model: 'Civic Hatchback',
    year: 2021,
    image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=300&h=180&fit=crop',
    offersCount: null,
    category: 'Hatchback',
    slug: 'honda-civic-hatchback',
  },
  {
    id: 6,
    brand: 'Ford',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg',
    model: 'Mustang GT',
    year: 2022,
    image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=300&h=180&fit=crop',
    offersCount: 1420,
    category: 'Coupe',
    slug: 'ford-mustang-gt',
  },
  {
    id: 7,
    brand: 'Toyota',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_carlogo.svg',
    model: 'RAV4 AWD',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=300&h=180&fit=crop',
    offersCount: null,
    category: 'SUV',
    slug: 'toyota-rav4-awd',
  },
  {
    id: 8,
    brand: 'Honda',
    brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg',
    model: 'CR-V Hybrid',
    year: 2023,
    image: 'https://images.unsplash.com/photo-1568844293986-ca7c5dca8c97?w=300&h=180&fit=crop',
    offersCount: null,
    category: 'SUV',
    slug: 'honda-crv-hybrid',
  },
];

const MOCK_BODY_TYPES = [
  { id: 1, name: 'Sedan', count: 12450, icon: 'sedan' },
  { id: 2, name: 'SUV / Crossover', count: 18320, icon: 'suv' },
  { id: 3, name: 'Pickup', count: 7240, icon: 'pickup' },
  { id: 4, name: 'Coupe', count: 4310, icon: 'coupe' },
  { id: 5, name: 'Hatchback', count: 9870, icon: 'hatchback' },
  { id: 6, name: 'Van', count: 3150, icon: 'van' },
];

const MOCK_BLOG_POSTS = [
  {
    id: 1,
    title: 'Top-20 Most Popular Crossovers and SUV in Ukraine',
    excerpt: 'We analyzed thousands of listings to compile the definitive ranking of the most sought-after SUVs on the market today.',
    date: '2024-03-15',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=340&fit=crop',
    slug: 'top-20-popular-crossovers-suv-ukraine',
    category: 'Reviews',
  },
  {
    id: 2,
    title: 'Can I Visit a Dealership During COVID-19 Pandemic?',
    excerpt: 'A comprehensive guide to safely shopping for a car during the pandemic, including dealership protocols and virtual alternatives.',
    date: '2024-03-10',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=340&fit=crop',
    slug: 'visit-dealership-covid-pandemic',
    category: 'Guides',
  },
];

const MOCK_POPULAR_BRANDS = [
  { id: 1, name: 'Mercedes-Benz', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg', count: 4200 },
  { id: 2, name: 'Audi', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg', count: 3800 },
  { id: 3, name: 'Volkswagen', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Volkswagen_logo_2019.svg', count: 5100 },
  { id: 4, name: 'BMW', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg', count: 4600 },
  { id: 5, name: 'Honda', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg', count: 6200 },
  { id: 6, name: 'Ford', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg', count: 7800 },
];

const MOCK_ALL_BRANDS = [
  'Acura', 'Alfa Romeo', 'AMC', 'Aston Martin',
  'Audi', 'Bentley', 'BMW', 'Buick',
  'Cadillac', 'Chevrolet', 'Chrysler', 'Datsun',
  'Dodge', 'Eagle', 'Ferrari', 'Fiat',
  'Ford', 'Genesis', 'GMC', 'Honda',
  'Hummer', 'Hyundai', 'Infiniti', 'Isuzu',
  'Iveco', 'Jaguar', 'Jeep', 'Kia',
  'Lamborghini', 'Land Rover', 'Lexus', 'Lincoln',
  'Maserati', 'Mazda', 'McLaren', 'Mercedes-Benz',
  'Mercury', 'MG', 'MINI', 'Mitsubishi',
  'Nissan', 'Oldsmobile', 'Plymouth', 'Pontiac',
  'Porsche', 'RAM', 'Rolls-Royce', 'Saab',
  'Saturn', 'Scion', 'Shelby', 'Smart',
  'Subaru', 'Suzuki', 'Tesla', 'Toyota',
  'Triumph', 'Volkswagen', 'Volvo',
];

const MOCK_LOCATIONS = [
  { id: 1, name: 'Kyiv (+100km)', value: 'kyiv' },
  { id: 2, name: 'Kharkiv (+50km)', value: 'kharkiv' },
  { id: 3, name: 'Odessa (+50km)', value: 'odessa' },
  { id: 4, name: 'Lviv (+100km)', value: 'lviv' },
  { id: 5, name: 'Dnipro (+100km)', value: 'dnipro' },
];

const MOCK_PRICE_RANGES = [
  { label: 'Under $5,000', value: '0-5000' },
  { label: '$5,000 – $10,000', value: '5000-10000' },
  { label: '$10,000 – $20,000', value: '10000-20000' },
  { label: '$20,000 – $35,000', value: '20000-35000' },
  { label: '$35,000 – $50,000', value: '35000-50000' },
  { label: 'Over $50,000', value: '50000+' },
];

const MOCK_SEARCH_RESULTS_COUNT = 98130;

// ─── Service Functions ─────────────────────────────────────────────────────────
// Swap `Promise.resolve(...)` with `fetch(...)` to go live.

/**
 * Fetch best-selling cars for the carousel.
 * @returns {Promise<Array>}
 */
export async function fetchBestSellingCars() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/cars?sort=best-selling`).then(r => r.json());
  return Promise.resolve(MOCK_BEST_SELLING);
}

/**
 * Fetch most visited cars for the carousel.
 * @returns {Promise<Array>}
 */
export async function fetchMostVisitedCars() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/cars?sort=most-visited`).then(r => r.json());
  return Promise.resolve([...MOCK_BEST_SELLING].reverse());
}

/**
 * Fetch most popular cars in a location.
 * @param {string} location - Location slug (e.g. 'kyiv')
 * @returns {Promise<Array>}
 */
export async function fetchPopularCars(location = 'kyiv') {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/cars?sort=popular&location=${location}`).then(r => r.json());
  return Promise.resolve(MOCK_POPULAR_CARS);
}

/**
 * Search cars by filters.
 * @param {{ location?: string, brand?: string, priceRange?: string, bodyType?: string, page?: number }} filters
 * @returns {Promise<{ results: Array, total: number, page: number }>}
 */
export async function searchCars(filters = {}) {
  // REPLACE WITH:
  // const params = new URLSearchParams(filters);
  // return fetch(`${API_BASE_URL}/cars/search?${params}`).then(r => r.json());
  console.log('[API] searchCars called with filters:', filters);
  return Promise.resolve({
    results: MOCK_BEST_SELLING,
    total: MOCK_SEARCH_RESULTS_COUNT,
    page: filters.page || 1,
  });
}

/**
 * Fetch available body types with counts.
 * @returns {Promise<Array>}
 */
export async function fetchBodyTypes() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/body-types`).then(r => r.json());
  return Promise.resolve(MOCK_BODY_TYPES);
}

/**
 * Fetch latest blog posts.
 * @param {number} limit
 * @returns {Promise<Array>}
 */
export async function fetchBlogPosts(limit = 2) {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/blog?limit=${limit}`).then(r => r.json());
  return Promise.resolve(MOCK_BLOG_POSTS.slice(0, limit));
}

/**
 * Fetch popular brands with logos.
 * @returns {Promise<Array>}
 */
export async function fetchPopularBrands() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/brands?featured=true`).then(r => r.json());
  return Promise.resolve(MOCK_POPULAR_BRANDS);
}

/**
 * Fetch all brand names (alphabetical).
 * @returns {Promise<string[]>}
 */
export async function fetchAllBrands() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/brands`).then(r => r.json());
  return Promise.resolve(MOCK_ALL_BRANDS);
}

/**
 * Fetch available search form options.
 * @returns {Promise<{ locations: Array, priceRanges: Array, brands: string[] }>}
 */
export async function fetchSearchOptions() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/search-options`).then(r => r.json());
  return Promise.resolve({
    locations: MOCK_LOCATIONS,
    priceRanges: MOCK_PRICE_RANGES,
    brands: MOCK_ALL_BRANDS,
    totalListings: MOCK_SEARCH_RESULTS_COUNT,
  });
}

/**
 * Get total number of active listings (for hero CTA).
 * @returns {Promise<number>}
 */
export async function fetchListingsCount() {
  // REPLACE WITH: return fetch(`${API_BASE_URL}/listings/count`).then(r => r.json());
  return Promise.resolve(MOCK_SEARCH_RESULTS_COUNT);
}
