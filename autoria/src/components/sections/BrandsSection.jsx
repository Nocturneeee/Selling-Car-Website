import { useEffect, useState } from 'react';
import { fetchPopularBrands, fetchAllBrands } from '../../services/api';

function chunkIntoColumns(arr, cols) {
  const perCol = Math.ceil(arr.length / cols);
  return Array.from({ length: cols }, (_, i) => arr.slice(i * perCol, (i + 1) * perCol));
}

export default function BrandsSection() {
  const [popularBrands, setPopularBrands] = useState([]);
  const [allBrands, setAllBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchPopularBrands(), fetchAllBrands()])
      .then(([popular, all]) => { setPopularBrands(popular); setAllBrands(all); })
      .finally(() => setLoading(false));
  }, []);

  const brandColumns = chunkIntoColumns(allBrands, 4);

  return (
    <>
      {/* Popular Brands */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-50"
        aria-labelledby="popular-brands-heading"
      >
        <h2 id="popular-brands-heading" className="text-xl font-bold text-gray-900 mb-6">
          Popular brands
        </h2>

        {loading ? (
          <div className="flex gap-6 flex-wrap">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="w-24 h-16 rounded-xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4" role="list" aria-label="Popular car brands">
            {popularBrands.map(brand => (
              <a
                key={brand.id}
                href={`/search?brand=${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                role="listitem"
                aria-label={`Browse ${brand.name} vehicles`}
                className="group flex flex-col items-center justify-center gap-2 py-5 px-3 rounded-xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-md transition-all duration-200"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-8 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                  width="48"
                  height="32"
                />
                <span className="text-xs text-gray-500 font-medium group-hover:text-gray-700 transition-colors">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* All Brands A–Z */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-50"
        aria-labelledby="all-brands-heading"
      >
        <h2 id="all-brands-heading" className="text-xl font-bold text-gray-900 mb-6">
          All brands
        </h2>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-8" role="list" aria-label="All car brands">
            {brandColumns.map((col, ci) =>
              col.map(brand => (
                <a
                  key={brand}
                  href={`/search?brand=${brand.toLowerCase().replace(/\s+/g, '-')}`}
                  role="listitem"
                  className="text-sm text-gray-600 hover:text-red-500 transition-colors py-0.5"
                >
                  {brand}
                </a>
              ))
            )}
          </div>
        )}
      </section>
    </>
  );
}
