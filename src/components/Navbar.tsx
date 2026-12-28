import { useState } from 'react';
import { BUSINESS } from '../data/business';

interface NavbarProps {
  trayCount: number;
  onOpenTray: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu', mobileLabel: 'Menu' },
  { href: '#customizer', label: 'Brew Lab', mobileLabel: 'Brew Lab Customizer' },
  { href: '#events', label: 'Events', mobileLabel: 'Private Events' },
  { href: '#reviews', label: 'Reviews', mobileLabel: 'Reviews' },
  { href: '#visit', label: 'Visit Us', mobileLabel: 'Visit Us' },
];

export function Navbar({ trayCount, onOpenTray }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="navbar"
      className="sticky top-0 z-40 bg-crema-50/90 backdrop-blur-md border-b border-stone-200/80 transition-shadow"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-espresso-900 text-crema-300 flex items-center justify-center shadow-sm group-hover:bg-crema-600 group-hover:text-white transition-colors">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 3h6" />
                <path d="M10 3v5.172a2 2 0 0 1-.586 1.414L4.414 14.586A2 2 0 0 0 5.828 18h12.344a2 2 0 0 0 1.414-3.414L14.586 9.586A2 2 0 0 1 14 8.172V3" />
                <path d="M6.5 14h11" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-lg tracking-tight text-stone-900">
                The Lab
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-crema-600">
                Coffee Bar
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-stone-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Open Tray Button */}
            <button
              id="open-tray-btn"
              type="button"
              aria-label="Open Pre-Order Tray"
              onClick={onOpenTray}
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-800 text-sm font-semibold hover:border-crema-500 hover:bg-crema-100/60 transition-colors shadow-sm cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-crema-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="hidden sm:inline">Tray</span>
              <span
                id="tray-count-badge"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-espresso-900 text-crema-100 font-mono text-[11px] font-bold"
              >
                {trayCount}
              </span>
            </button>

            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-espresso-900 text-crema-50 text-sm font-medium hover:bg-crema-600 transition-colors shadow-sm"
            >
              <svg
                className="w-4 h-4 text-emerald-400"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z" />
              </svg>
              <span>WhatsApp / Book</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-xl text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-stone-200 bg-crema-50 px-4 py-4 space-y-3 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-link block py-2 text-stone-700 font-medium hover:text-stone-900"
            >
              {link.mobileLabel}
            </a>
          ))}
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-espresso-900 text-crema-50 text-sm font-medium"
          >
            <span>WhatsApp / Book</span>
          </a>
        </div>
      )}
    </header>
  );
}
