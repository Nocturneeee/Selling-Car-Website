import { Instagram, Facebook, Twitter } from 'lucide-react';

const FOOTER_COLS = [
  {
    title: 'autoria',
    isLogo: true,
    links: [
      { label: 'Sell Car', href: '/sell' },
      { label: 'Buy Car', href: '/buy' },
      { label: 'Dealers', href: '/dealers' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Careers', href: '/careers' },
      { label: 'Help', href: '/help' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div>
            <a href="/" className="inline-block mb-4">
              <span className="text-xl font-semibold text-gray-900">
                auto<span className="text-red-500">ria</span>
              </span>
            </a>
            <div className="flex gap-3 mt-4">
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLS.map(col => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* App Badges */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
              Get the App
            </h3>
            <div className="space-y-3">
              <a
                href="#"
                aria-label="Download on the App Store"
                className="flex items-center gap-3 bg-gray-900 text-white rounded-lg px-4 py-2 w-fit hover:bg-gray-700 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="leading-tight">
                  <span className="text-[10px] font-light block">Download on the</span>
                  <span className="text-sm font-semibold">App Store</span>
                </div>
              </a>
              <a
                href="#"
                aria-label="Get it on Google Play"
                className="flex items-center gap-3 bg-gray-900 text-white rounded-lg px-4 py-2 w-fit hover:bg-gray-700 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M3.18 23.76c.34.19.74.19 1.09 0L16.76 12 12.24 7.48 3.18 23.76zm17.48-11.03L17.9 11.1l-1.14 1.14 2.76 2.76c.37-.4.58-.92.58-1.43 0-.3-.07-.57-.54-.84zM3.18.24A1.29 1.29 0 002 1.33v21.34c0 .5.27.95.68 1.19l.1.06 11.96-11.96v-.28L3.18.24zm14.48 10.14L4.17.48l-.99-.24 12.34 12.34 2.14-2.2z"/>
                </svg>
                <div className="leading-tight">
                  <span className="text-[10px] font-light block">Get it on</span>
                  <span className="text-sm font-semibold">Google Play</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">
            © {year} autoria — All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Marketplace for buyers and sellers who love cars
          </p>
        </div>
      </div>
    </footer>
  );
}
