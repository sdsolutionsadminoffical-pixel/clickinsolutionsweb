import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';

interface HeaderProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Grades', href: '#categories' },
  { label: 'Contact', href: '#contact' },
];

const LOGO_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_2ogc7r2ogc7r2ogc_531d8255.png';

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#e5eaf2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-6">
        {/* Zone 1: Single-line brand logo */}
        <a
          href="#home"
          aria-label={COMPANY_INFO.name}
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457d6]"
        >
          {logoFailed ? (
            <span className="font-[family-name:var(--font-display)] text-[1.0625rem] font-extrabold tracking-tight text-[#101b36]">
              {COMPANY_INFO.name}
            </span>
          ) : (
            <img
              src={LOGO_IMAGE}
              alt={COMPANY_INFO.name}
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-10 w-auto object-contain mix-blend-multiply sm:h-11"
            />
          )}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#46516a] underline-offset-4 transition-colors duration-150 hover:text-[#2457d6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457d6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#2457d6] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] sm:inline-flex"
          >
            Contact Sales
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#e5eaf2] text-[#101b36] transition-colors hover:bg-[#f5f7fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e5eaf2] bg-white px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#172033] transition-colors hover:bg-[#f5f7fb] hover:text-[#2457d6]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#2457d6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1745bd]"
            >
              Contact Sales
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
