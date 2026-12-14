import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import {
  COMPANY_INFO,
  PRODUCT_CATEGORIES,
  type BuyingChannel,
  type GradeCode,
} from '../data/catalog';

interface ContactSectionProps {
  selectedCategory: string;
  selectedGrade: GradeCode | 'Any';
  selectedChannel: BuyingChannel;
  notes: string;
  onCategoryChange: (value: string) => void;
  onGradeChange: (value: GradeCode | 'Any') => void;
  onChannelChange: (value: BuyingChannel) => void;
  onNotesChange: (value: string) => void;
}

export function ContactSection({
  selectedCategory,
  selectedGrade,
  selectedChannel,
  notes,
  onCategoryChange,
  onGradeChange,
  onChannelChange,
  onNotesChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard fallback not needed if blocked; mailto remains primary
    }
  };

  const buildMailtoHref = (summaryText: string) => {
    const subject = encodeURIComponent(
      `Product Enquiry (${selectedChannel}) — ${selectedCategory}`
    );
    const body = encodeURIComponent(summaryText);
    return `mailto:${COMPANY_INFO.salesEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your name or company name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const gradeText =
      selectedGrade === 'Any' ? 'Confirm at enquiry' : selectedGrade;
    const notesText =
      notes.trim() || 'Please share current stock, condition, and pricing.';

    const summary = [
      `Name / Company: ${trimmedName}`,
      `Reply Email: ${trimmedEmail}`,
      `Buying Channel: ${selectedChannel}`,
      `Product Category: ${selectedCategory}`,
      `Grade Preference: ${gradeText}`,
      `Requirement Details: ${notesText}`,
    ].join('\n');

    try {
      const payload = new URLSearchParams({
        'form-name': 'sales-enquiry',
        name: trimmedName,
        email: trimmedEmail,
        channel: selectedChannel,
        category: selectedCategory,
        grade: gradeText,
        notes: notesText,
      });
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
    } catch {
      // Non-blocking fallback so mailto and clipboard summary always work
    }

    setSubmittedSummary(summary);
  };

  return (
    <section id="contact" className="bg-[#101b36] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#7ce8eb]">Get in touch</p>
          <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-white">
            Let’s discuss your requirement.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#c1cbe0]">
            For product availability, wholesale rates, single-piece orders,
            careers and other enquiries, use the enquiry builder or contact the
            appropriate email address below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left column: Validated interactive enquiry builder */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold tracking-tight text-white">
              Prepare a sales enquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#c1cbe0]">
              Select your product category, grade, and channel to compose a
              structured message for our sales desk.
            </p>

            {submittedSummary ? (
              <div className="mt-6 rounded-xl border border-[#20b8c8]/40 bg-[#0a1329]/70 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#7ce8eb]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Enquiry summary ready</span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-[family-name:var(--font-sans)] text-sm leading-relaxed text-[#d2dced]">
                  {submittedSummary}
                </pre>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submittedSummary)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#20b8c8] px-4 py-2.5 text-sm font-bold text-[#062638] transition-colors hover:bg-[#3ad0df]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('enquiry', submittedSummary)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    {copiedKey === 'enquiry' ? (
                      <>
                        <Check className="h-4 w-4 text-[#7ce8eb]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="min-h-[44px] px-2 text-sm font-medium text-[#c1cbe0] underline-offset-4 hover:text-white hover:underline"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="sales-enquiry"
                data-netlify="true"
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <input type="hidden" name="form-name" value="sales-enquiry" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#c1cbe0]"
                    >
                      Your name or business
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Anirban Sen / Metro Telecom"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/20 bg-[#0a1329]/70 px-3.5 py-2.5 text-sm text-white placeholder-[#7c8eb2] focus:border-[#20b8c8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-[#c1cbe0]"
                    >
                      Your email address
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyer@company.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/20 bg-[#0a1329]/70 px-3.5 py-2.5 text-sm text-white placeholder-[#7c8eb2] focus:border-[#20b8c8] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="enquiry-channel"
                      className="block text-xs font-semibold text-[#c1cbe0]"
                    >
                      Buying channel
                    </label>
                    <select
                      id="enquiry-channel"
                      name="channel"
                      value={selectedChannel}
                      onChange={(e) =>
                        onChannelChange(e.target.value as BuyingChannel)
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/20 bg-[#0a1329] px-3 py-2.5 text-sm text-white focus:border-[#20b8c8] focus:outline-none"
                    >
                      <option value="B2B">B2B (Wholesale)</option>
                      <option value="B2R">B2R (Reseller)</option>
                      <option value="B2C">B2C (Single Piece)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-category"
                      className="block text-xs font-semibold text-[#c1cbe0]"
                    >
                      Product category
                    </label>
                    <select
                      id="enquiry-category"
                      name="category"
                      value={selectedCategory}
                      onChange={(e) => onCategoryChange(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/20 bg-[#0a1329] px-3 py-2.5 text-sm text-white focus:border-[#20b8c8] focus:outline-none"
                    >
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-grade"
                      className="block text-xs font-semibold text-[#c1cbe0]"
                    >
                      Grade preference
                    </label>
                    <select
                      id="enquiry-grade"
                      name="grade"
                      value={selectedGrade}
                      onChange={(e) =>
                        onGradeChange(e.target.value as GradeCode | 'Any')
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/20 bg-[#0a1329] px-3 py-2.5 text-sm text-white focus:border-[#20b8c8] focus:outline-none"
                    >
                      <option value="Any">Confirm at enquiry</option>
                      <option value="S1">S1</option>
                      <option value="S2">S2</option>
                      <option value="S3">S3</option>
                      <option value="S4">S4</option>
                      <option value="S5">S5</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-semibold text-[#c1cbe0]"
                  >
                    Models, quantity or spare part requirements
                  </label>
                  <textarea
                    id="enquiry-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                    placeholder="Share models, 4G/5G requirement, single-piece or bulk quantity..."
                    className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#0a1329]/70 px-3.5 py-2.5 text-sm text-white placeholder-[#7c8eb2] focus:border-[#20b8c8] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#fca5a5]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#20b8c8] px-5 py-2.5 text-sm font-bold text-[#062638] transition-colors duration-150 hover:bg-[#3ad0df] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ce8eb]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Enquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right column: Direct sales, careers & company verification details */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">
                Sales & general enquiries
              </h3>

              <div className="mt-4 space-y-3.5 text-sm">
                <div>
                  <span className="block text-xs font-semibold text-[#8fa3c7]">
                    Email
                  </span>
                  <div className="mt-0.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${COMPANY_INFO.salesEmail}`}
                      className="break-all font-medium text-[#d2dced] transition-colors hover:text-[#7ce8eb]"
                    >
                      {COMPANY_INFO.salesEmail}
                    </a>
                    <button
                      type="button"
                      aria-label="Copy sales email"
                      onClick={() =>
                        handleCopy('salesEmail', COMPANY_INFO.salesEmail)
                      }
                      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-white/15 px-2 text-xs text-[#c1cbe0] transition-colors hover:border-white/30 hover:text-white"
                    >
                      {copiedKey === 'salesEmail' ? (
                        <Check className="h-3.5 w-3.5 text-[#7ce8eb]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === 'salesEmail' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#8fa3c7]">
                    Business address
                  </span>
                  <p className="mt-0.5 leading-relaxed text-[#d2dced]">
                    {COMPANY_INFO.addressLines[0]}
                    <br />
                    {COMPANY_INFO.addressLines[1]}
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#8fa3c7]">
                    Owner
                  </span>
                  <p className="mt-0.5 text-[#d2dced]">{COMPANY_INFO.owner}</p>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={`mailto:${COMPANY_INFO.salesEmail}?subject=Product%20Enquiry`}
                  className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-lg bg-[#2457d6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1745bd]"
                >
                  Email Sales
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">
                Careers & company details
              </h3>

              <div className="mt-4 space-y-3.5 text-sm">
                <div>
                  <span className="block text-xs font-semibold text-[#8fa3c7]">
                    Careers
                  </span>
                  <a
                    href={`mailto:${COMPANY_INFO.careersEmail}`}
                    className="mt-0.5 inline-block break-all font-medium text-[#d2dced] transition-colors hover:text-[#7ce8eb]"
                  >
                    {COMPANY_INFO.careersEmail}
                  </a>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#8fa3c7]">
                    Udyam registration number
                  </span>
                  <p className="mt-0.5 font-[family-name:var(--font-mono)] font-medium tabular-nums text-[#d2dced]">
                    {COMPANY_INFO.udyamNumber}
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#8fa3c7]">
                    Find our location
                  </span>
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-medium text-[#7ce8eb] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open address in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={`mailto:${COMPANY_INFO.careersEmail}`}
                  className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Contact Careers
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
