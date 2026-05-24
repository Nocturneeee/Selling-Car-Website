import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { fetchBodyTypes } from '../../services/api';

// Minimal inline SVG silhouettes for each body type
const BODY_ICONS = {
  sedan: (
    <svg viewBox="0 0 64 28" fill="none" className="w-14 h-7" aria-hidden="true">
      <rect x="8" y="14" width="48" height="10" rx="3" fill="currentColor" opacity="0.15"/>
      <path d="M16 14 C18 6, 26 5, 32 5 C38 5, 46 6, 48 14" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <circle cx="18" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
      <circle cx="46" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
    </svg>
  ),
  suv: (
    <svg viewBox="0 0 64 28" fill="none" className="w-14 h-7" aria-hidden="true">
      <rect x="8" y="10" width="48" height="14" rx="3" fill="currentColor" opacity="0.15"/>
      <rect x="12" y="4" width="40" height="10" rx="2" fill="currentColor" opacity="0.12"/>
      <circle cx="18" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
      <circle cx="46" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
    </svg>
  ),
  pickup: (
    <svg viewBox="0 0 64 28" fill="none" className="w-14 h-7" aria-hidden="true">
      <rect x="8" y="12" width="48" height="12" rx="2" fill="currentColor" opacity="0.15"/>
      <rect x="10" y="5" width="24" height="10" rx="2" fill="currentColor" opacity="0.12"/>
      <circle cx="16" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
      <circle cx="48" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
    </svg>
  ),
  coupe: (
    <svg viewBox="0 0 64 28" fill="none" className="w-14 h-7" aria-hidden="true">
      <rect x="8" y="16" width="48" height="8" rx="2" fill="currentColor" opacity="0.15"/>
      <path d="M14 16 C20 6, 44 6, 50 16" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <circle cx="18" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
      <circle cx="46" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
    </svg>
  ),
  hatchback: (
    <svg viewBox="0 0 64 28" fill="none" className="w-14 h-7" aria-hidden="true">
      <rect x="8" y="14" width="48" height="10" rx="2" fill="currentColor" opacity="0.15"/>
      <path d="M16 14 C18 7, 30 6, 44 8 L50 14" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <circle cx="18" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
      <circle cx="46" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
    </svg>
  ),
  van: (
    <svg viewBox="0 0 64 28" fill="none" className="w-14 h-7" aria-hidden="true">
      <rect x="6" y="8" width="52" height="16" rx="3" fill="currentColor" opacity="0.15"/>
      <rect x="8" y="6" width="50" height="4" rx="1" fill="currentColor" opacity="0.1"/>
      <circle cx="16" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
      <circle cx="48" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" fill="white"/>
    </svg>
  ),
};

export default function CategoryGrid() {
  const [bodyTypes, setBodyTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBodyTypes()
      .then(setBodyTypes)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-50"
      aria-labelledby="body-type-heading"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 id="body-type-heading" className="text-xl font-bold text-gray-900">
          Browse by body type
        </h2>
        <a
          href="/search"
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <Search size={14} aria-hidden="true" />
          Advanced search
        </a>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 rounded-xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3" role="list">
          {bodyTypes.map((type) => (
            <a
              key={type.id}
              href={`/search?bodyType=${type.icon}`}
              role="listitem"
              className="group flex flex-col items-center justify-center gap-2 py-5 px-3 rounded-xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md hover:bg-gray-50 transition-all duration-200 cursor-pointer text-center"
              aria-label={`Browse ${type.name} vehicles`}
            >
              <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
                {BODY_ICONS[type.icon] ?? BODY_ICONS.sedan}
              </span>
              <span className="text-xs font-medium text-gray-700">{type.name}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
