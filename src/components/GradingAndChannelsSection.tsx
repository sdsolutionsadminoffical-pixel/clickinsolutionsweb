import { useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import {
  BUYING_CHANNELS,
  GRADE_CATEGORIES,
  type BuyingChannel,
  type GradeCode,
} from '../data/catalog';

interface GradingAndChannelsSectionProps {
  selectedGrade: GradeCode;
  selectedChannel: BuyingChannel;
  onSelectGrade: (grade: GradeCode) => void;
  onSelectChannel: (channel: BuyingChannel) => void;
  onStartEnquiryWithGrade: (grade: GradeCode) => void;
  onStartEnquiryWithChannel: (channel: BuyingChannel) => void;
}

const GRADING_CHART_IMAGE =
  '/src/assets/images/device_grading_s1_s5_chart_1797245442131.jpg';

export function GradingAndChannelsSection({
  selectedGrade,
  selectedChannel,
  onSelectGrade,
  onSelectChannel,
  onStartEnquiryWithGrade,
  onStartEnquiryWithChannel,
}: GradingAndChannelsSectionProps) {
  const [hoveredGrade, setHoveredGrade] = useState<GradeCode | null>(null);
  const [chartFailed, setChartFailed] = useState(false);

  const activeGradeInfo =
    GRADE_CATEGORIES.find((g) => g.code === (hoveredGrade ?? selectedGrade)) ??
    GRADE_CATEGORIES[0];

  const activeChannelInfo =
    BUYING_CHANNELS.find((c) => c.id === selectedChannel) ?? BUYING_CHANNELS[0];

  return (
    <>
      {/* S1 to S5 Device Grading Section */}
      <section id="categories" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#2457d6]">
              Device grading
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-[#101b36]">
              S1 to S5 categories
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5b677d]">
              We offer products across S1, S2, S3, S4 and S5 categories. Grade
              definitions and condition can vary by product or stock lot, so
              please confirm the exact grading details with our team before
              purchase.
            </p>
          </div>

          {/* Visual Grading Reference Chart Image */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#e5eaf2] bg-[#f5f7fb]">
            {chartFailed ? (
              <div className="overflow-x-auto bg-white p-4 sm:p-6">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#101b36] text-white">
                      <th className="px-4 py-3 font-semibold">Grade</th>
                      <th className="px-4 py-3 font-semibold">Condition Level</th>
                      <th className="px-4 py-3 font-semibold">
                        Typical Physical &amp; Functional State
                      </th>
                      <th className="px-4 py-3 font-semibold">Best Suited For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5eaf2]">
                    {GRADE_CATEGORIES.map((row) => (
                      <tr key={row.code} className="hover:bg-[#f5f7fb]">
                        <td className="px-4 py-3 font-[family-name:var(--font-mono)] font-bold tabular-nums text-[#2457d6]">
                          {row.code}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#101b36]">
                          {row.label}
                        </td>
                        <td className="px-4 py-3 text-[#46516a]">
                          {row.physicalState}
                        </td>
                        <td className="px-4 py-3 text-[#46516a]">
                          {row.bestSuitedFor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <img
                src={GRADING_CHART_IMAGE}
                alt="Device Grading Guide S1 to S5 comparing Condition Level, Typical Physical and Functional State, and Best Suited For"
                referrerPolicy="no-referrer"
                onError={() => setChartFailed(true)}
                className="w-full bg-white object-contain"
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5eaf2] bg-[#f5f7fb] px-5 py-3.5 text-xs text-[#5b677d]">
              <span>
                Visual reference · S1 (Excellent) through S5 (Acceptable / Scrap)
              </span>
              <a
                href={GRADING_CHART_IMAGE}
                download="click-in-solutions-s1-s5-grading-guide.jpg"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2457d6] transition-colors hover:text-[#1745bd]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Grading Image</span>
              </a>
            </div>
          </div>

          {/* Interactive S1 to S5 selector */}
          <div
            role="tablist"
            aria-label="Select device grade category"
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5"
          >
            {GRADE_CATEGORIES.map((grade) => {
              const isSelected = selectedGrade === grade.code;
              return (
                <button
                  key={grade.code}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHoveredGrade(grade.code)}
                  onMouseLeave={() => setHoveredGrade(null)}
                  onClick={() => onSelectGrade(grade.code)}
                  className={`flex flex-col items-center justify-center rounded-xl border px-3 py-4 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] ${
                    isSelected
                      ? 'border-[#2457d6] bg-[#edf2ff]'
                      : 'border-[#e5eaf2] bg-white hover:border-[#2457d6]/40 hover:bg-[#f5f7fb]'
                  }`}
                >
                  <strong className="font-[family-name:var(--font-mono)] text-2xl font-bold tabular-nums text-[#2457d6]">
                    {grade.code}
                  </strong>
                  <span className="mt-1 text-xs font-semibold text-[#101b36]">
                    {grade.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active grade detail strip */}
          <div className="mt-5 flex flex-col justify-between gap-5 rounded-2xl border border-[#e5eaf2] bg-[#f5f7fb] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-sm font-bold text-[#101b36]">
                <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#2457d6]">
                  {activeGradeInfo.code}
                </span>{' '}
                · {activeGradeInfo.label}
              </p>
              <p className="text-sm leading-relaxed text-[#46516a]">
                <strong className="font-semibold text-[#101b36]">
                  State:
                </strong>{' '}
                {activeGradeInfo.physicalState}
              </p>
              <p className="text-sm leading-relaxed text-[#46516a]">
                <strong className="font-semibold text-[#101b36]">
                  Best suited for:
                </strong>{' '}
                {activeGradeInfo.bestSuitedFor}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onStartEnquiryWithGrade(activeGradeInfo.code)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2457d6] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
            >
              <span>Enquire for {activeGradeInfo.code}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Buying Channels & Marketplace Association Section */}
      <section className="border-t border-[#e5eaf2] bg-[#f5f7fb] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-stretch gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold text-[#2457d6]">
              Our customers
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.5rem)] font-extrabold leading-[1.15] tracking-tight text-[#101b36]">
              One sourcing destination. Multiple buying channels.
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[#46516a]">
              We cater to B2B, B2R and B2C requirements, from bulk wholesale
              enquiries to individual single-piece purchases.
            </p>

            {/* Interactive Buying Channel Selector */}
            <div className="mt-6">
              <div
                role="tablist"
                aria-label="Buying channel"
                className="inline-flex flex-wrap gap-1 rounded-xl border border-[#e5eaf2] bg-white p-1"
              >
                {BUYING_CHANNELS.map((channel) => {
                  const active = selectedChannel === channel.id;
                  return (
                    <button
                      key={channel.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => onSelectChannel(channel.id)}
                      className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6] sm:text-sm ${
                        active
                          ? 'bg-[#101b36] text-white'
                          : 'text-[#46516a] hover:text-[#101b36]'
                      }`}
                    >
                      {channel.title}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 border-t border-[#e5eaf2] pt-4 sm:flex-row sm:items-center">
                <p className="max-w-lg text-sm leading-relaxed text-[#46516a]">
                  {activeChannelInfo.description}
                </p>
                <button
                  type="button"
                  onClick={() => onStartEnquiryWithChannel(activeChannelInfo.id)}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2457d6] transition-colors hover:text-[#1745bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457d6]"
                >
                  <span>Start {activeChannelInfo.id} enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-[#cde6ec] bg-gradient-to-br from-[#edf4ff] to-[#e6fbfc] p-7 sm:p-9 lg:col-span-5">
            <p className="text-xs font-semibold text-[#1399a8]">
              Marketplace partnership
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#101b36]">
              CLT Partner of Flipkart &amp; Amazon
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#43516b] sm:text-base">
              We are a CLT partner of Flipkart and Amazon, supporting B2B, B2R
              and B2C electronics sourcing across smartphones, refurbished
              devices, laptops, iPads and spare parts. Contact us for stock
              availability and partnership details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
