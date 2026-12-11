import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';

const ENQUIRY_TOPICS = [
  'Confirm Operating Hours',
  'Visiting with a Pet',
  'Menu & Dietary Question',
  'General Cafe Enquiry',
] as const;

const MAX_NOTE_LENGTH = 400;

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

interface PreparedEnquiry {
  url: string;
  text: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(ENQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter at least 2 characters for your name.';
    }

    if (trimmedPhone) {
      const digits = trimmedPhone.replace(/[^\d]/g, '');
      if (digits.length < 10 || digits.length > 15) {
        nextErrors.phone = 'If provided, please enter a valid 10–15 digit phone number.';
      }
    }

    if (trimmedMessage.length > MAX_NOTE_LENGTH) {
      nextErrors.message = `Please keep your note within ${MAX_NOTE_LENGTH} characters.`;
    }

    return nextErrors;
  };

  const handleComposeWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPrepared(null);
      return;
    }

    setErrors({});
    setCopyStatus('idle');

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    const parts = [
      `Hello Cup eBong Cafe, my name is ${trimmedName}.`,
      `Topic: ${topic}.`,
    ];
    if (trimmedPhone) {
      parts.push(`Callback number: ${trimmedPhone}.`);
    }
    if (trimmedMessage) {
      parts.push(trimmedMessage);
    }

    const text = parts.join(' ');
    const url = `https://wa.me/919874366645?text=${encodeURIComponent(text)}`;
    setPrepared({ url, text });
  };

  const handleCopyMessage = async () => {
    if (!prepared) return;
    try {
      if (!navigator.clipboard) {
        setCopyStatus('failed');
        return;
      }
      await navigator.clipboard.writeText(prepared.text);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setTopic(ENQUIRY_TOPICS[0]);
    setMessage('');
    setErrors({});
    setPrepared(null);
    setCopyStatus('idle');
  };

  return (
    <>
      <PageHeader
        kicker="Visit & Contact · Hindustan Park, Kolkata"
        title="Find Your Way to Our Table"
        description="Verified address, direct telephone, Google Maps directions, Instagram, and WhatsApp enquiry for Cup eBong Cafe."
      />

      <section className="bg-[#E9E1D0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Verified Contact Ledger */}
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Verified Business Coordinates
              </p>
              <h2 className="mt-3 font-editorial text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium text-[#20251D]">
                Cup eBong Cafe, Hindustan Park
              </h2>

              <div className="mt-8 divide-y divide-[#20251D]/14 border-t border-b border-[#20251D]/14">
                <div className="py-5">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#666F52]">
                    Address
                  </p>
                  <address className="mt-2 not-italic text-base leading-relaxed text-[#20251D]">
                    {CAFE_INFO.addressLine1}
                    <br />
                    {CAFE_INFO.addressLine2}
                  </address>
                </div>

                <div className="py-5">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#666F52]">
                    Phone &amp; WhatsApp
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium tabular-nums text-[#20251D] transition-colors hover:text-[#A66D42]"
                    >
                      <Phone className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                      <span>{CAFE_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={CAFE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#A66D42] hover:text-[#20251D]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="py-5">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#666F52]">
                    Instagram
                  </p>
                  <a
                    href={CAFE_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-[#20251D] transition-colors hover:text-[#A66D42]"
                  >
                    <Instagram className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                    <span>{CAFE_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="py-5">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#666F52]">
                    Operating Hours
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#52574C]">
                    {CAFE_INFO.hoursNote}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={CAFE_INFO.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#20251D] px-6 py-2.5 text-sm font-medium text-[#E9E1D0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#A66D42]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Google Maps Directions</span>
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#20251D]/28 px-5 py-2.5 text-sm font-medium text-[#20251D] whitespace-nowrap shrink-0 transition-colors hover:border-[#20251D] hover:bg-[#F3EDE0]"
                >
                  <Phone className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                  <span>Click to Call</span>
                </a>
              </div>
            </Reveal>

            {/* Right: Direct WhatsApp Enquiry Composer */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-sm border border-[#20251D]/14 bg-[#F3EDE0] p-6 sm:p-10">
                <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                  Direct Enquiry Helper
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-[#20251D]">
                  Prepare a WhatsApp Message
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52574C]">
                  Compose a message below to generate a pre-filled WhatsApp enquiry for {CAFE_INFO.phoneDisplay}. This helper runs in your browser only and does not submit online table bookings.
                </p>

                <form onSubmit={handleComposeWhatsApp} className="mt-7 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-medium tracking-[0.06em] text-[#20251D]"
                    >
                      Your Name <span className="text-[#8B5731]">(Required)</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Ananya Sen"
                      className={`mt-2 block w-full min-h-[44px] rounded-sm border bg-[#E9E1D0]/60 px-4 py-2.5 text-sm text-[#20251D] placeholder:text-[#52574C]/65 focus:outline-none ${
                        errors.name
                          ? 'border-[#8B5731] focus:border-[#8B5731]'
                          : 'border-[#20251D]/22 focus:border-[#A66D42]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8B5731]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-medium tracking-[0.06em] text-[#20251D]"
                    >
                      Callback Phone <span className="text-[#666F52]">(Optional)</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. +91 98XXX XXXXX"
                      className={`mt-2 block w-full min-h-[44px] rounded-sm border bg-[#E9E1D0]/60 px-4 py-2.5 text-sm tabular-nums text-[#20251D] placeholder:text-[#52574C]/65 focus:outline-none ${
                        errors.phone
                          ? 'border-[#8B5731] focus:border-[#8B5731]'
                          : 'border-[#20251D]/22 focus:border-[#A66D42]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8B5731]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-topic"
                      className="block text-xs font-medium tracking-[0.06em] text-[#20251D]"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="enquiry-topic"
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-2 block w-full min-h-[44px] rounded-sm border border-[#20251D]/22 bg-[#E9E1D0]/60 px-4 py-2.5 text-sm text-[#20251D] focus:border-[#A66D42] focus:outline-none"
                    >
                      {ENQUIRY_TOPICS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs font-medium tracking-[0.06em] text-[#20251D]"
                      >
                        Optional Note
                      </label>
                      <span className="text-[0.75rem] tabular-nums text-[#666F52]">
                        {message.length}/{MAX_NOTE_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      maxLength={MAX_NOTE_LENGTH + 20}
                      value={message}
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Ask about today’s hours, menu availability, or visiting with your pet..."
                      className={`mt-2 block w-full rounded-sm border bg-[#E9E1D0]/60 px-4 py-2.5 text-sm text-[#20251D] placeholder:text-[#52574C]/65 focus:outline-none ${
                        errors.message
                          ? 'border-[#8B5731] focus:border-[#8B5731]'
                          : 'border-[#20251D]/22 focus:border-[#A66D42]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#8B5731]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#A66D42] px-6 py-2.5 text-sm font-medium text-[#F3EDE0] transition-colors hover:bg-[#8B5731] sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare WhatsApp Link</span>
                    </button>

                    {(name || phone || message || prepared) && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#20251D]/22 px-4 py-2.5 text-sm font-medium text-[#20251D] transition-colors hover:border-[#20251D] hover:bg-[#E9E1D0]"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </form>

                {prepared && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-sm border border-[#20251D]/16 bg-[#E9E1D0] p-5"
                  >
                    <p className="text-xs font-medium tracking-[0.06em] text-[#20251D]">
                      WhatsApp Enquiry Ready
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#52574C]">
                      {prepared.text}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={prepared.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm bg-[#20251D] px-4 py-2 text-xs font-medium text-[#E9E1D0] transition-colors hover:bg-[#A66D42]"
                      >
                        <span>Open in WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#20251D]/24 px-4 py-2 text-xs font-medium text-[#20251D] transition-colors hover:border-[#20251D] hover:bg-[#F3EDE0]"
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#666F52]" aria-hidden="true" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                    {copyStatus === 'failed' && (
                      <p role="alert" className="mt-2 text-xs text-[#8B5731]">
                        Unable to copy automatically in this browser — please select the text above or open WhatsApp directly.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
