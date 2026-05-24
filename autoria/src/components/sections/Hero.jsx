import SearchForm from '../ui/SearchForm';

export default function Hero() {
  return (
    <section
      className="relative min-h-[480px] md:min-h-[540px] flex flex-col items-center justify-center overflow-hidden bg-gray-50"
      aria-label="Find your next car"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&h=700&fit=crop)',
        }}
        aria-hidden="true"
      />
      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/80" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto">
        <p className="text-sm text-gray-500 mb-2 tracking-wide">
          Marketplace for buyers and sellers who love cars
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
          Find your next car here
        </h1>

        {/* Search Bar */}
        <div className="flex justify-center px-0 sm:px-4">
          <SearchForm />
        </div>
      </div>

      {/* Decorative car silhouette bottom */}
      <div className="absolute bottom-0 right-0 w-2/5 max-w-md pointer-events-none select-none" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&h=400&fit=crop"
          alt=""
          className="w-full h-48 object-cover object-left opacity-15 mask-bottom"
          loading="eager"
        />
      </div>
    </section>
  );
}
