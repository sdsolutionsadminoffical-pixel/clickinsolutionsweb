import { Check } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';

const BUYING_OPTIONS = [
  'Wholesale and single-piece enquiries',
  'New and refurbished device options',
  'Mobile, laptop and Apple-related spare parts',
  'Business and individual customer support',
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-stretch gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14">
        {/* Left column: About story & leadership */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-semibold text-[#2457d6]">
            About Click In Solutions
          </p>
          <h2 className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-[#101b36]">
            Your electronics sourcing partner in Kolkata.
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#46516a]">
            Led by owner{' '}
            <strong className="font-semibold text-[#101b36]">
              {COMPANY_INFO.owner}
            </strong>
            , Click In Solutions deals in wholesale and retail technology
            products. We work with a range of device categories and supply
            options to support businesses, resellers and individual buyers.
          </p>
          <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-[#46516a]">
            Our business details and Udyam registration information are
            provided below for customer reference.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#e5eaf2] pt-5 text-sm text-[#5b677d]">
            <span className="font-semibold text-[#101b36]">
              CLT Partner of Flipkart &amp; Amazon
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Udyam Reg:{' '}
              <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums text-[#101b36]">
                {COMPANY_INFO.udyamNumber}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Kidderpore, Kolkata 700023</span>
          </div>
        </div>

        {/* Right column: Flexible buying options */}
        <div className="flex flex-col justify-center rounded-2xl border border-[#e5eaf2] bg-[#f5f7fb] p-7 sm:p-9 lg:col-span-6">
          <h3 className="text-xl font-bold tracking-tight text-[#101b36]">
            Flexible buying options
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#46516a] sm:text-base">
            Whether you need a single device or want to source in volume,
            connect with our team to discuss availability, condition, grade and
            pricing.
          </p>

          <ul className="mt-6 divide-y divide-[#e5eaf2]">
            {BUYING_OPTIONS.map((option) => (
              <li
                key={option}
                className="flex items-center gap-3 py-3 text-sm font-medium text-[#172033] first:pt-0 last:pb-0 sm:text-[0.95rem]"
              >
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#e6fbfc] text-[#1399a8]"
                >
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </span>
                <span>{option}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
