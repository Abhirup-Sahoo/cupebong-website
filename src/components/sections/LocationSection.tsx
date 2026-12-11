import React from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeData';
import { AppLink } from '../../lib/router';
import { Reveal } from '../ui/Reveal';

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="border-t border-[#20251D]/12 bg-[#E9E1D0] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Verified Location Details */}
          <Reveal className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Visit Us · South Kolkata
              </p>
              <h2
                id="location-heading"
                className="mt-4 font-editorial text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] font-medium text-[#20251D]"
              >
                Find Us in Hindustan Park
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52574C]">
                Nestled on the ground floor beside Byloom in the tree-lined lanes of Hindustan Park, Kolkata.
              </p>

              <div className="mt-10 divide-y divide-[#20251D]/14 border-t border-b border-[#20251D]/14">
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <span className="text-xs font-medium tracking-[0.08em] text-[#666F52] sm:col-span-4">
                    Address
                  </span>
                  <address className="not-italic text-sm leading-relaxed text-[#20251D] sm:col-span-8">
                    {CAFE_INFO.addressLine1}
                    <br />
                    {CAFE_INFO.addressLine2}
                  </address>
                </div>

                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <span className="text-xs font-medium tracking-[0.08em] text-[#666F52] sm:col-span-4">
                    Telephone
                  </span>
                  <div className="sm:col-span-8">
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="text-sm font-medium text-[#20251D] tabular-nums transition-colors hover:text-[#A66D42]"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <span className="text-xs font-medium tracking-[0.08em] text-[#666F52] sm:col-span-4">
                    Operating Hours
                  </span>
                  <p className="text-sm leading-relaxed text-[#52574C] sm:col-span-8">
                    {CAFE_INFO.hoursNote}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <span className="text-xs font-medium tracking-[0.08em] text-[#666F52] sm:col-span-4">
                    Instagram
                  </span>
                  <div className="sm:col-span-8">
                    <a
                      href={CAFE_INFO.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#20251D] transition-colors hover:text-[#A66D42]"
                    >
                      <span>{CAFE_INFO.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={CAFE_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#20251D] px-6 py-2.5 text-sm font-medium tracking-[0.02em] text-[#E9E1D0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#A66D42] hover:text-[#F3EDE0]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#20251D]/28 bg-transparent px-5 py-2.5 text-sm font-medium text-[#20251D] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#20251D] hover:bg-[#F3EDE0]"
              >
                <Phone className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                <span>Call Cafe</span>
              </a>

              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#20251D]/28 bg-transparent px-5 py-2.5 text-sm font-medium text-[#20251D] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#20251D] hover:bg-[#F3EDE0]"
              >
                <MessageCircle className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </Reveal>

          {/* Architectural Wayfinding Card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-sm bg-[#20251D] p-8 text-[#E9E1D0] sm:p-10">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#879071]">
                  Landmark Wayfinding
                </p>
                <h3 className="mt-4 font-editorial text-3xl leading-snug font-medium text-[#F3EDE0]">
                  58 E, Ground Floor, Beside Byloom
                </h3>
                <p className="mt-4 text-sm leading-relaxed tracking-[0.01em] text-[#C7BFA9]">
                  Located in the heart of Hindustan Park — one of South Kolkata’s most walkable pockets of independent boutiques, heritage residences, and neighborhood cafes.
                </p>

                <div className="mt-8 space-y-4 border-t border-[#E9E1D0]/16 pt-7 text-sm text-[#E9E1D0]/85">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#C7BFA9]">Landmark</span>
                    <span className="text-right font-medium text-[#F3EDE0]">Beside Byloom</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#C7BFA9]">Area</span>
                    <span className="text-right font-medium text-[#F3EDE0]">Hindustan Park</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#C7BFA9]">Postal Code</span>
                    <span className="text-right font-medium tabular-nums text-[#F3EDE0]">
                      Kolkata 700029
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 border-t border-[#E9E1D0]/16 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={CAFE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#E9E1D0] transition-colors hover:text-[#A66D42]"
                >
                  <Instagram className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                  <span>Follow {CAFE_INFO.instagramHandle}</span>
                </a>

                <AppLink
                  to="/contact"
                  className="editorial-link text-sm font-medium text-[#A66D42] hover:text-[#E9E1D0]"
                >
                  Contact Details
                </AppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
