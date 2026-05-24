import { ChevronLeft, ChevronRight } from 'lucide-react';
import CarCard from './CarCard';
import { useCarousel } from '../../hooks';

/**
 * CarCarousel – tabbed section carousel with prev/next nav.
 */
export default function CarCarousel({ cars = [], loading = false }) {
  const VISIBLE = 4;
  const { index, prev, next, canPrev, canNext } = useCarousel(cars.length, VISIBLE);

  const visibleCars = cars.slice(index, index + VISIBLE);

  if (loading) {
    return (
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: VISIBLE }).map((_, i) => (
          <div key={i} className="w-56 sm:w-60 flex-shrink-0 rounded-2xl bg-gray-100 h-52 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Prev Button */}
      <button
        onClick={prev}
        disabled={!canPrev}
        aria-label="Previous cars"
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 disabled:opacity-0 disabled:pointer-events-none transition-all"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Cards row */}
      <div className="flex gap-4 overflow-hidden">
        {visibleCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
        {/* Fill empty slots on last page */}
        {visibleCars.length < VISIBLE &&
          Array.from({ length: VISIBLE - visibleCars.length }).map((_, i) => (
            <div key={`empty-${i}`} className="w-56 sm:w-60 flex-shrink-0" />
          ))
        }
      </div>

      {/* Next Button */}
      <button
        onClick={next}
        disabled={!canNext}
        aria-label="Next cars"
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 disabled:opacity-0 disabled:pointer-events-none transition-all"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
