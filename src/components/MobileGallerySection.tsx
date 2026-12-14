import { useState } from 'react';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import {
  MOBILE_SHOWCASE_ITEMS,
  type MobileBrandFilter,
  type MobileShowcaseItem,
} from '../data/catalog';

interface MobileGallerySectionProps {
  onEnquireModel: (modelsLine: string) => void;
}

const BRAND_FILTERS: MobileBrandFilter[] = [
  'All',
  'Apple',
  'Samsung',
  'OPPO',
  'Realme',
  'Vivo',
];

function MobilePhotoCard({
  item,
  onEnquireModel,
}: {
  item: MobileShowcaseItem;
  onEnquireModel: (modelsLine: string) => void;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5eaf2] bg-white transition-colors duration-150 hover:border-[#2457d6]/45">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#edf2ff]">
          {imageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#dceaff] to-[#e6fbfc] p-6 text-center">
              <Smartphone
                className="h-8 w-8 text-[#2457d6]"
                aria-hidden="true"
              />
              <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#101b36]">
                {item.title}
              </span>
            </div>
          ) : (
            <img
              src={item.imagePath}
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
            {item.networkMeta}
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
          onClick={() => onEnquireModel(item.modelsLine)}
          className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2457d6] transition-colors duration-150 hover:text-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
        >
          <span>Enquire for {item.brand} stock</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

export function MobileGallerySection({
  onEnquireModel,
}: MobileGallerySectionProps) {
  const [brandFilter, setBrandFilter] = useState<MobileBrandFilter>('All');

  const visibleItems =
    brandFilter === 'All'
      ? MOBILE_SHOWCASE_ITEMS
      : MOBILE_SHOWCASE_ITEMS.filter((item) => item.brand === brandFilter);

  return (
    <section
      id="devices"
      className="border-b border-[#e5eaf2] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2457d6]">
              Available device lines
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-[#101b36]">
              Apple iPhone &amp; Android 4G / 5G stock
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5b677d]">
              Browse Apple iPhone X through 15 Pro alongside Samsung, OPPO,
              Realme and Vivo 4G and 5G smartphones. Availability and S1–S5 lot
              grading are confirmed directly upon enquiry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter smartphone brands"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#e5eaf2] bg-[#f5f7fb] p-1"
          >
            {BRAND_FILTERS.map((brand) => {
              const active = brandFilter === brand;
              return (
                <button
                  key={brand}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setBrandFilter(brand)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] sm:text-sm ${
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
            <MobilePhotoCard
              key={item.id}
              item={item}
              onEnquireModel={onEnquireModel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
