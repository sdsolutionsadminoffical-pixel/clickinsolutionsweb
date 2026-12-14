import { useState } from 'react';
import { ArrowRight, Laptop, Smartphone, Wrench } from 'lucide-react';

interface HeroProps {
  onEnquireNow: (categoryTitle?: string) => void;
}

type PreviewMode = 'mobiles' | 'computing' | 'parts';

const PREVIEW_ITEMS: Record<
  PreviewMode,
  {
    label: string;
    title: string;
    description: string;
    specs: string[];
    imagePath: string;
    imageAlt: string;
  }
> = {
  mobiles: {
    label: 'Mobiles & Tabs',
    title: 'Smartphones, iPads & Refurbished 4G/5G',
    description: 'Wholesale stock lots and single-piece units across S1–S5 categories.',
    specs: ['4G & 5G Mobile Phones', 'iPads & Tablets', 'B2B · B2R · B2C'],
    imagePath: '/src/assets/images/hero_mobiles_tabs_1797245043901.jpg',
    imageAlt:
      'Flagship smartphones and an iPad tablet arranged neatly on a studio surface',
  },
  computing: {
    label: 'Laptops & Tabs',
    title: 'Laptops, Tablets & Global Products',
    description: 'Computing hardware sourced for business teams, resellers, and individual buyers.',
    specs: ['Business Laptops', 'iPads & Tablets', 'Global Product Sourcing'],
    imagePath: '/src/assets/images/hero_laptops_tabs_1797245044308.jpg',
    imageAlt:
      'Business laptops and a slim tablet with keyboard arranged on a studio desk',
  },
  parts: {
    label: 'Spare Parts',
    title: 'Mobile & Laptop Spare Parts',
    description: 'Component sourcing for repair centres, service teams, and hardware resellers.',
    specs: ['Mobile Displays & Batteries', 'Laptop Boards & Fans', 'Apple-Related Parts'],
    imagePath: '/src/assets/images/hero_mobile_laptop_parts_1797245045449.jpg',
    imageAlt:
      'Mobile phone OLED screen, battery, laptop motherboard, SSD, RAM, and cooling fan spare parts flat-lay',
  },
};

export function Hero({ onEnquireNow }: HeroProps) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('mobiles');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activePreview = PREVIEW_ITEMS[previewMode];
  const isImageFailed = Boolean(failedImages[previewMode]);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#101b36] py-16 text-white sm:py-20 lg:py-24"
      style={{
        backgroundImage:
          'radial-gradient(circle at 86% 18%, rgba(40, 74, 155, 0.55) 0%, transparent 40%), linear-gradient(125deg, #101b36 0%, #152b59 100%)',
      }}
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-stretch gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Value proposition & primary CTA */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium tracking-wide text-[#7ce8eb]">
            Technology sourcing · Wholesale · Retail · CLT Partner of Flipkart &amp; Amazon
          </p>

          <h1 className="mt-4 max-w-xl text-[clamp(2.35rem,4.5vw,4.15rem)] font-extrabold leading-[1.06] tracking-tight text-white">
            Smart devices. Smarter business.
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#d4def2] sm:text-lg">
            Click In Solutions is a CLT partner of Flipkart and Amazon, supplying
            smartphones, refurbished devices, laptops, iPads, global products
            and spare parts — serving business buyers and individual customers
            from Kolkata.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#products"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#20b8c8] px-5 py-3 text-sm font-bold text-[#062638] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#3ad0df] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ce8eb]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onEnquireNow()}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-[#8294bd]/70 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* Right column: Interactive device category showcase */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7 lg:col-span-5">
          <div>
            {/* Segmented mode switcher */}
            <div
              role="tablist"
              aria-label="Device category preview"
              className="grid grid-cols-3 gap-1 rounded-xl bg-[#0a1329]/70 p-1"
            >
              {(
                [
                  { id: 'mobiles', label: 'Mobiles & Tabs', Icon: Smartphone },
                  { id: 'computing', label: 'Laptops & Tabs', Icon: Laptop },
                  { id: 'parts', label: 'Parts', Icon: Wrench },
                ] as const
              ).map(({ id, label, Icon }) => {
                const isSelected = previewMode === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setPreviewMode(id)}
                    className={`flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ce8eb] ${
                      isSelected
                        ? 'bg-[#20b8c8] text-[#062638]'
                        : 'text-[#c9d6ee] hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Studio hardware photograph */}
            <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#dceaff] to-[#a7dce6]">
              {isImageFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#101b36]">
                  <Smartphone className="h-8 w-8 text-[#2457d6]" aria-hidden="true" />
                  <span className="text-sm font-bold">{activePreview.title}</span>
                </div>
              ) : (
                <img
                  src={activePreview.imagePath}
                  alt={activePreview.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [previewMode]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          <div className="mt-5 border-t border-white/15 pt-5">
            <h2 className="text-lg font-bold tracking-tight text-white">
              From single pieces to wholesale
            </h2>
            <p className="mt-1 text-sm text-[#d6e2f5]">
              {activePreview.title} — {activePreview.description}
            </p>
            <p className="mt-3 text-xs font-medium text-[#7ce8eb]">
              {activePreview.specs.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
