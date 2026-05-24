import { useState, useEffect } from 'react';
import CarCarousel from '../ui/CarCarousel';
import { fetchBestSellingCars, fetchMostVisitedCars } from '../../services/api';

const TABS = [
  { id: 'most-selling', label: 'Most selling', fetchFn: fetchBestSellingCars },
  { id: 'best-selling', label: 'Best selling', fetchFn: fetchBestSellingCars },
  { id: 'most-visited', label: 'Most visited', fetchFn: fetchMostVisitedCars },
];

export default function BestSellingSection() {
  const [activeTab, setActiveTab] = useState('best-selling');
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tab = TABS.find(t => t.id === activeTab);
    if (!tab) return;
    setLoading(true);
    tab.fetchFn()
      .then(setCars)
      .finally(() => setLoading(false));
  }, [activeTab]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" aria-labelledby="featured-cars-heading">

      {/* Tab Bar */}
      <div className="flex items-center gap-1 mb-8 border-b border-gray-100 overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors relative ${
              activeTab === tab.id
                ? 'text-red-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Hidden heading for accessibility / SEO */}
      <h2 id="featured-cars-heading" className="sr-only">
        Featured Cars — {TABS.find(t => t.id === activeTab)?.label}
      </h2>

      <CarCarousel cars={cars} loading={loading} />
    </section>
  );
}
