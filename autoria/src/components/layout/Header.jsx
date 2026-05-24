import { useState } from 'react';
import { Search, Heart, User, Menu, X, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/', active: true },
  { label: 'Sell Car', href: '/sell' },
  { label: 'Buy Car', href: '/buy' },
  { label: 'Dealers', href: '/dealers' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a href="/" className="flex-shrink-0 flex items-center">
            <span className="text-xl font-semibold tracking-tight text-gray-900">
              auto<span className="text-red-500">ria</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-red-500 ${
                  link.active ? 'text-gray-900 border-b-2 border-red-500 pb-0.5' : 'text-gray-500'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Icon Group */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-50"
            >
              <Search size={18} />
            </button>
            <button
              aria-label="Wishlist"
              className="p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-50"
            >
              <Heart size={18} />
            </button>
            <button
              aria-label="Account"
              className="p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-50"
            >
              <User size={18} />
            </button>
            {/* Mobile menu toggle */}
            <button
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden p-2 text-gray-500"
              onClick={() => setMobileOpen(o => !o)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2 space-y-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                link.active
                  ? 'bg-red-50 text-red-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
