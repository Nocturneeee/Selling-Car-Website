import { Heart, ArrowRight } from 'lucide-react';

/**
 * CarCard – used in both carousel sections.
 * @param {{ car: object, compact?: boolean }} props
 */
export default function CarCard({ car, compact = false }) {
  return (
    <article className="group bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-lg hover:border-gray-200 transition-all duration-300 flex-shrink-0 w-56 sm:w-60">

      {/* Brand + Wishlist row */}
      <div className="flex items-center justify-between px-4 pt-4 pb-1">
        <div className="flex items-center gap-2">
          {car.brandLogo ? (
            <img
              src={car.brandLogo}
              alt={`${car.brand} logo`}
              className="w-6 h-6 object-contain"
              loading="lazy"
            />
          ) : (
            <div className="w-6 h-6 bg-gray-100 rounded-full" />
          )}
          <span className="text-xs font-medium text-gray-500">{car.year}</span>
        </div>
        <button
          aria-label={`Add ${car.brand} ${car.model} to wishlist`}
          className="p-1 text-gray-300 hover:text-red-500 transition-colors"
        >
          <Heart size={16} />
        </button>
      </div>

      {/* Car Image */}
      <div className="overflow-hidden bg-gray-50 mx-3 rounded-xl h-32">
        <img
          src={car.image}
          alt={`${car.year} ${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="px-4 py-3">
        <h3 className="text-sm font-semibold text-gray-900 truncate">
          {car.brand} {car.model}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">{car.category}</p>

        {car.offersCount != null && (
          <a
            href={`/cars/${car.slug}`}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 group/link"
          >
            {car.offersCount.toLocaleString()} offers
            <ArrowRight
              size={12}
              className="group-hover/link:translate-x-0.5 transition-transform"
            />
          </a>
        )}
      </div>
    </article>
  );
}
