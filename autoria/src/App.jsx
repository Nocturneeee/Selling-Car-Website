import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import BestSellingSection from './components/sections/BestSellingSection';
import CategoryGrid from './components/sections/CategoryGrid';
import PopularSection from './components/sections/PopularSection';
import BlogSection from './components/sections/BlogSection';
import BrandsSection from './components/sections/BrandsSection';

/**
 * Root App
 * 
 * For Next.js App Router: move this content into app/page.jsx
 * and split each section into a server component + async data fetch.
 * Replace Promise.resolve() in services/api.js with real fetch() calls.
 */
export default function App() {
  return (
    <>
      {/* SEO meta would go in Next.js metadata export or <Helmet> */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white text-gray-900 px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        {/* 1 · Hero + Search */}
        <Hero />

        {/* 2 · Featured Cars Carousel (tabbed) */}
        <BestSellingSection />

        {/* 3 · Browse by Body Type */}
        <CategoryGrid />

        {/* 4 · Most Popular in Location */}
        <PopularSection />

        {/* 5 · Latest Blog Posts */}
        <BlogSection />

        {/* 6 · Popular Brands + All Brands */}
        <BrandsSection />
      </main>

      <Footer />
    </>
  );
}
