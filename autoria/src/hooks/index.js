import { useState, useEffect, useCallback } from 'react';

/**
 * Generic async data hook.
 * Usage: const { data, loading, error, refetch } = useAsync(fetchFn, [deps])
 */
export function useAsync(asyncFn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  const execute = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const data = await asyncFn();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error.message });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { execute(); }, [execute]);

  return { ...state, refetch: execute };
}

/**
 * Search state manager. Syncs filters to URL query params.
 */
export function useSearchFilters(onSearch) {
  const [filters, setFilters] = useState({
    location: '',
    brand: '',
    priceRange: '',
  });

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    if (typeof onSearch === 'function') {
      onSearch(filters);
    }
    // Push to URL for SEO / shareable links
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.pushState({}, '', newUrl);
  };

  return { filters, updateFilter, handleSearch };
}

/**
 * Carousel controller (keyboard + click navigation).
 */
export function useCarousel(totalItems, visibleCount = 4) {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, totalItems - visibleCount);

  const prev = () => setIndex(i => Math.max(0, i - 1));
  const next = () => setIndex(i => Math.min(maxIndex, i + 1));

  return { index, prev, next, canPrev: index > 0, canNext: index < maxIndex };
}
