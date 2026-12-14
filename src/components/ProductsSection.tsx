import { useState } from 'react';
import {
  ArrowUpRight,
  Globe,
  Laptop,
  Package,
  RefreshCw,
  Smartphone,
  Wrench,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductFilterGroup,
} from '../data/catalog';

interface ProductsSectionProps {
  onSelectCategory: (categoryTitle: string) => void;
}

const CATEGORY_ICONS: Record<string, typeof Smartphone> = {
  smartphones: Smartphone,
  refurbished: RefreshCw,
  computing: Laptop,
  global: Globe,
  preowned: Package,
  parts: Wrench,
};

export function ProductsSection({ onSelectCategory }: ProductsSectionProps) {
  const [filter, setFilter] = useState<ProductFilterGroup>('all');

  const visibleProducts =
    filter === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((item) => item.filterGroup === filter);

  return (
    <section
      id="products"
      className="border-y border-[#e5eaf2] bg-[#f5f7fb] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Section header + functional segmented filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2457d6]">What we offer</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-[#101b36]">
              Products for every kind of buyer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5b677d]">
              Explore our product categories and contact us for current stock,
              specifications, condition and quotations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter product categories"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-xl border border-[#e5eaf2] bg-white p-1"
          >
            {(
              [
                { id: 'all', label: 'All Categories' },
                { id: 'devices', label: 'Devices' },
                { id: 'sourcing', label: 'Sourcing & Parts' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] sm:text-sm ${
                    active
                      ? 'bg-[#101b36] text-white'
                      : 'text-[#46516a] hover:text-[#101b36]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento grid when showing all; clean 3-column grid when filtered */}
        <div
          className={`mt-10 grid grid-cols-1 gap-4 sm:gap-5 ${
            filter === 'all' ? 'lg:grid-cols-12' : 'md:grid-cols-3'
          }`}
        >
          {visibleProducts.map((item: ProductCategory) => {
            const Icon = CATEGORY_ICONS[item.id] ?? Smartphone;
            const isFullWidthHighlight =
              filter === 'all' && item.id === 'parts';

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#e5eaf2] bg-white p-6 transition-colors duration-150 hover:border-[#2457d6]/45 sm:p-7 ${
                  filter === 'all' ? item.spanClass : ''
                } ${
                  isFullWidthHighlight
                    ? 'lg:flex-row lg:items-center lg:justify-between lg:gap-8'
                    : ''
                }`}
              >
                <div className={isFullWidthHighlight ? 'max-w-2xl' : ''}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#edf2ff] text-[#2457d6]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-medium text-[#5b677d]">
                      {item.channels}
                    </p>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#101b36]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#46516a] sm:text-[0.95rem]">
                    {item.summary}
                  </p>
                </div>

                <div
                  className={
                    isFullWidthHighlight
                      ? 'mt-5 shrink-0 lg:mt-0'
                      : 'mt-6 border-t border-[#e5eaf2] pt-4'
                  }
                >
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.title)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2457d6] transition-colors duration-150 hover:text-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
                  >
                    <span>Enquire about {item.title}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
