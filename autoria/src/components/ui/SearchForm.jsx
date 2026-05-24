import { useState, useEffect } from 'react';
import { MapPin, Tag, DollarSign, Search, ChevronDown } from 'lucide-react';
import { fetchSearchOptions, searchCars } from '../../services/api';
import { useSearchFilters } from '../../hooks';

/**
 * Hero SearchForm
 * Manages its own state. Calls searchCars() on submit and pushes URL params.
 */
export default function SearchForm() {
  const [options, setOptions] = useState({ locations: [], priceRanges: [], brands: [], totalListings: 0 });
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [searching, setSearching] = useState(false);
  const [resultCount, setResultCount] = useState(null);

  useEffect(() => {
    fetchSearchOptions()
      .then(data => { setOptions(data); setResultCount(data.totalListings); })
      .finally(() => setLoadingOptions(false));
  }, []);

  const handleSearch = async (filters) => {
    setSearching(true);
    try {
      const results = await searchCars(filters);
      setResultCount(results.total);
      // In a real app: navigate to /search?brand=ford&price=...
    } finally {
      setSearching(false);
    }
  };

  const { filters, updateFilter, handleSearch: submitSearch } = useSearchFilters(handleSearch);

  const displayCount = resultCount != null
    ? resultCount.toLocaleString()
    : options.totalListings?.toLocaleString() ?? '—';

  return (
    <form
      role="search"
      aria-label="Search cars"
      onSubmit={(e) => { e.preventDefault(); submitSearch(); }}
      className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-1 w-full max-w-3xl"
    >
      {/* Location */}
      <div className="flex-1 relative">
        <label htmlFor="search-location" className="sr-only">Location</label>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
          <MapPin size={16} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
          <select
            id="search-location"
            value={filters.location}
            onChange={(e) => updateFilter('location', e.target.value)}
            disabled={loadingOptions}
            className="w-full bg-transparent text-sm text-gray-700 outline-none cursor-pointer appearance-none"
          >
            <option value="">All Locations</option>
            {options.locations.map(loc => (
              <option key={loc.value} value={loc.value}>{loc.name}</option>
            ))}
          </select>
          <ChevronDown size={14} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
        </div>
      </div>

      <div className="hidden sm:block w-px h-8 bg-gray-200 self-center" aria-hidden="true" />

      {/* Brand */}
      <div className="flex-1 relative">
        <label htmlFor="search-brand" className="sr-only">Brand and model</label>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
          <Tag size={16} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
          <select
            id="search-brand"
            value={filters.brand}
            onChange={(e) => updateFilter('brand', e.target.value)}
            disabled={loadingOptions}
            className="w-full bg-transparent text-sm text-gray-700 outline-none cursor-pointer appearance-none"
          >
            <option value="">Brand and model</option>
            {options.brands.map(brand => (
              <option key={brand} value={brand.toLowerCase()}>{brand}</option>
            ))}
          </select>
          <ChevronDown size={14} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
        </div>
      </div>

      <div className="hidden sm:block w-px h-8 bg-gray-200 self-center" aria-hidden="true" />

      {/* Price */}
      <div className="flex-1 relative">
        <label htmlFor="search-price" className="sr-only">Price range</label>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
          <DollarSign size={16} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
          <select
            id="search-price"
            value={filters.priceRange}
            onChange={(e) => updateFilter('priceRange', e.target.value)}
            disabled={loadingOptions}
            className="w-full bg-transparent text-sm text-gray-700 outline-none cursor-pointer appearance-none"
          >
            <option value="">Any price</option>
            {options.priceRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
        </div>
      </div>

      {/* CTA Button */}
      <button
        type="submit"
        disabled={searching}
        className="flex-shrink-0 flex items-center gap-2 bg-red-500 hover:bg-red-600 active:bg-red-700 disabled:opacity-70 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-red-200 whitespace-nowrap"
        aria-label={`Search ${displayCount} listings`}
      >
        <Search size={15} aria-hidden="true" />
        <span>{searching ? 'Searching…' : `${displayCount} results`}</span>
      </button>
    </form>
  );
}
