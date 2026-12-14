import { COMPANY_INFO } from '../data/catalog';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a1329] py-7 text-sm text-[#aab7d0]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-6">
        <p>© 2026 {COMPANY_INFO.name}. All rights reserved.</p>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#products" className="transition-colors hover:text-white">
            Products
          </a>
          <a href="#categories" className="transition-colors hover:text-white">
            Grades
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>

        <p>{COMPANY_INFO.cityRegion}</p>
      </div>
    </footer>
  );
}
