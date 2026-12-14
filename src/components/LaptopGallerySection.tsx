import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  LAPTOP_SHOWCASE_ITEMS,
  type LaptopBrandFilter,
  type LaptopShowcaseItem,
} from '../data/catalog';

interface LaptopGallerySectionProps {
  onEnquireLaptop: (modelsLine: string) => void;
}

const LAPTOP_BRAND_FILTERS: LaptopBrandFilter[] = [
  'All',
  'Dell',
  'Lenovo',
  'HP',
  'Compaq',
  'Toshiba',
  'Asus',
  'Acer',
];

function LaptopVectorFallback({ title }: { title: string }) {
  return (
    <div
      aria-label={title}
      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#e2eaf6] via-[#edf2ff] to-[#d9eef5] p-6"
    >
      <svg
        viewBox="0 0 280 170"
        className="h-36 w-auto drop-shadow-md"
        role="img"
        aria-hidden="true"
      >
        {/* Back ultrabook silhouette */}
        <rect
          x="105"
          y="18"
          width="140"
          height="92"
          rx="7"
          fill="#263147"
          stroke="#101b36"
          strokeWidth="4"
        />
        <rect x="113" y="26" width="124" height="76" rx="3" fill="#2457d6" opacity="0.22" />
        <path d="M95 112 H255 L263 122 H87 Z" fill="#1b263b" />

        {/* Front ThinkPad-inspired business laptop */}
        <rect
          x="28"
          y="36"
          width="146"
          height="96"
          rx="6"
          fill="#121826"
          stroke="#0a0e17"
          strokeWidth="4"
        />
        <rect x="36" y="44" width="130" height="80" rx="2" fill="#1d2f5e" />
        <polygon points="36,124 100,44 166,44 166,124" fill="#20b8c8" opacity="0.16" />
        <path d="M16 134 H186 L194 146 H8 Z" fill="#171e2e" />
        {/* Classic trackpoint accent */}
        <circle cx="101" cy="139" r="3" fill="#dc2626" />
        <rect x="82" y="141" width="38" height="3" rx="1.5" fill="#46516a" />
      </svg>
      <span className="mt-1 text-xs font-semibold tracking-wide text-[#334155]">
        {title} · ThinkPad &amp; IdeaPad Series
      </span>
    </div>
  );
}

function LaptopPhotoCard({
  item,
  onEnquireLaptop,
}: {
  item: LaptopShowcaseItem;
  onEnquireLaptop: (modelsLine: string) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const showFallback = !item.imagePath || imageError;

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5eaf2] bg-white transition-colors duration-150 hover:border-[#2457d6]/45">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#edf2ff]">
          {showFallback ? (
            <LaptopVectorFallback title={item.title} />
          ) : (
            <img
              src={item.imagePath as string}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          )}
        </div>

        <div className="p-6 pb-4">
          <p className="text-xs font-medium text-[#5b677d]">
            {item.specMeta}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-[#101b36]">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#46516a]">
            {item.description}
          </p>
        </div>
      </div>

      <div className="border-t border-[#e5eaf2] px-6 py-4">
        <button
          type="button"
          onClick={() => onEnquireLaptop(item.modelsLine)}
          className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2457d6] transition-colors duration-150 hover:text-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
        >
          <span>Enquire for {item.brands.join(' & ')} laptops</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

export function LaptopGallerySection({
  onEnquireLaptop,
}: LaptopGallerySectionProps) {
  const [brandFilter, setBrandFilter] = useState<LaptopBrandFilter>('All');

  const visibleItems =
    brandFilter === 'All'
      ? LAPTOP_SHOWCASE_ITEMS
      : LAPTOP_SHOWCASE_ITEMS.filter((item) =>
          item.brands.includes(brandFilter)
        );

  return (
    <section
      id="laptops"
      className="border-b border-[#e5eaf2] bg-[#f5f7fb] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2457d6]">
              Computing &amp; business laptops
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-[#101b36]">
              Dell, Lenovo, HP, Compaq, Toshiba, Asus &amp; Acer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5b677d]">
              Commercial and everyday laptops sourced for corporate procurement,
              resellers, and individual buyers across S1–S5 categories.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter laptop brands"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#e5eaf2] bg-white p-1"
          >
            {LAPTOP_BRAND_FILTERS.map((brand) => {
              const active = brandFilter === brand;
              return (
                <button
                  key={brand}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setBrandFilter(brand)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] sm:text-sm ${
                    active
                      ? 'bg-[#101b36] text-white'
                      : 'text-[#46516a] hover:text-[#101b36]'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <LaptopPhotoCard
              key={item.id}
              item={item}
              onEnquireLaptop={onEnquireLaptop}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
