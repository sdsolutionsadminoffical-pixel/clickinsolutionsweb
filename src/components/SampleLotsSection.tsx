import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, Package, X } from 'lucide-react';
import { SAMPLE_LOT_ITEMS, type SampleLotItem } from '../data/catalog';

interface SampleLotsSectionProps {
  onEnquireLot: (lotDescription: string) => void;
}

export function SampleLotsSection({ onEnquireLot }: SampleLotsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeLightbox, setActiveLightbox] = useState<SampleLotItem | null>(
    null
  );

  useEffect(() => {
    if (!activeLightbox) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightbox(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightbox]);

  return (
    <section
      id="samples"
      className="border-t border-[#e5eaf2] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2457d6]">
              Stock &amp; packing samples
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-[#101b36]">
              Sample VRP, Prexo &amp; box-to-box lots
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5b677d]">
              Real stock-lot photographs illustrating how wholesale cartons,
              QC-tagged units, and box-to-box bundles are packed and sorted for
              dispatches.
            </p>
          </div>
          <p className="text-xs font-medium text-[#5b677d]">
            Click any sample photo to inspect full size
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_LOT_ITEMS.map((item) => {
            const isFailed = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5eaf2] bg-white transition-colors duration-150 hover:border-[#2457d6]/45"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveLightbox(item)}
                    aria-label={`Inspect ${item.title} sample photo`}
                    className="relative block aspect-[4/5] w-full overflow-hidden bg-[#f5f7fb] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
                  >
                    {isFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#edf2ff] to-[#e6fbfc] p-6 text-center">
                        <Package
                          className="h-8 w-8 text-[#2457d6]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-bold text-[#101b36]">
                          {item.title}
                        </span>
                      </div>
                    ) : (
                      <>
                        <img
                          src={item.imagePath}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#101b36]/80 text-white backdrop-blur-sm transition-opacity duration-150 group-hover:bg-[#2457d6]"
                        >
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </>
                    )}
                  </button>

                  <div className="p-5 pb-4">
                    <p className="text-xs font-medium text-[#5b677d]">
                      {item.meta}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-[#101b36]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#46516a]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#e5eaf2] px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onEnquireLot(item.enquiryLabel)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2457d6] transition-colors duration-150 hover:text-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
                  >
                    <span>Enquire similar lot</span>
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

      {/* Lightbox preview modal */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setActiveLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1329]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#101b36] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-xs font-medium text-[#7ce8eb]">
                  {activeLightbox.meta}
                </p>
                <h3 className="text-base font-bold text-white">
                  {activeLightbox.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close sample photo preview"
                onClick={() => setActiveLightbox(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ce8eb]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-auto bg-[#0a1329] p-3 sm:p-4">
              <img
                src={activeLightbox.imagePath}
                alt={activeLightbox.imageAlt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[64vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-[#d2dced]">
                {activeLightbox.description}
              </p>
              <button
                type="button"
                onClick={() => {
                  const label = activeLightbox.enquiryLabel;
                  setActiveLightbox(null);
                  onEnquireLot(label);
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#20b8c8] px-4 py-2 text-xs font-bold text-[#062638] transition-colors hover:bg-[#3ad0df]"
              >
                <span>Enquire Similar Lot</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
