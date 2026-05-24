import { useState, useEffect } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import CarCarousel from '../ui/CarCarousel';
import { fetchPopularCars } from '../../services/api';

const LOCATIONS = [
  { value: 'kyiv', label: 'Kyiv (+100km)' },
  { value: 'kharkiv', label: 'Kharkiv (+50km)' },
  { value: 'odessa', label: 'Odessa (+50km)' },
  { value: 'lviv', label: 'Lviv (+100km)' },
];

export default function PopularSection() {
  const [location, setLocation] = useState('kyiv');
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchPopularCars(location)
      .then(setCars)
      .finally(() => setLoading(false));
  }, [location]);

  const locationLabel = LOCATIONS.find(l => l.value === location)?.label ?? location;

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-50"
      aria-labelledby="popular-cars-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <h2 id="popular-cars-heading" className="text-xl font-bold text-gray-900">
          Most popular in Ukraine
        </h2>

        {/* Location Dropdown */}
        <label className="flex items-center gap-1.5 cursor-pointer group">
          <MapPin size={14} className="text-gray-400" aria-hidden="true" />
          <span className="sr-only">Filter by location</span>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="text-sm font-medium text-gray-700 bg-transparent border-none outline-none cursor-pointer appearance-none pr-4"
            aria-label="Select location"
          >
            {LOCATIONS.map(loc => (
              <option key={loc.value} value={loc.value}>{loc.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="text-gray-400 -ml-3" aria-hidden="true" />
        </label>
      </div>

      <CarCarousel cars={cars} loading={loading} />
    </section>
  );
}
