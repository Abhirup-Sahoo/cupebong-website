import React from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ALL_ROUTES, CAFE_INFO } from '../../data/cafeData';
import { AppLink } from '../../lib/router';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E9E1D0]/14 bg-[#20251D] text-[#E9E1D0]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-5">
            <AppLink
              to="/"
              className="font-editorial text-3xl font-medium tracking-[0.02em] text-[#E9E1D0] sm:text-4xl"
            >
              {CAFE_INFO.brandName}
            </AppLink>
            <p className="mt-4 font-editorial text-xl italic text-[#C7BFA9]">
              {CAFE_INFO.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E9E1D0]/78">
              {CAFE_INFO.secondaryMessage} A warm neighborhood setting in Hindustan Park celebrating unhurried coffee, tea, comforting food, and Bengali adda.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-[#879071]">
              Explore
            </h2>
            <ul className="mt-4 space-y-1">
              {ALL_ROUTES.map((item) => (
                <li key={item.path}>
                  <AppLink
                    to={item.path}
                    className="editorial-link inline-flex min-h-[40px] items-center text-sm text-[#E9E1D0]/85 transition-colors hover:text-[#E9E1D0]"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Address & Contact */}
          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-[#879071]">
              Visit &amp; Connect
            </h2>
            <address className="mt-5 space-y-4 not-italic text-sm leading-relaxed text-[#E9E1D0]/82">
              <p>
                {CAFE_INFO.addressLine1}
                <br />
                {CAFE_INFO.addressLine2}
              </p>

              <p className="text-xs leading-relaxed text-[#C7BFA9]">
                Hours: {CAFE_INFO.hoursNote}
              </p>

              <div className="flex flex-col gap-1 pt-1">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[#E9E1D0] transition-colors hover:text-[#A66D42]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#A66D42]" aria-hidden="true" />
                  <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CAFE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[#E9E1D0] transition-colors hover:text-[#A66D42]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#A66D42]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={CAFE_INFO.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[#E9E1D0] transition-colors hover:text-[#A66D42]"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#A66D42]" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={CAFE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[#E9E1D0] transition-colors hover:text-[#A66D42]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#A66D42]" aria-hidden="true" />
                  <span>Instagram {CAFE_INFO.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Copyright & Independent Concept Disclosure */}
        <div className="mt-14 border-t border-[#E9E1D0]/14 pt-8">
          <div className="flex flex-col gap-4 text-xs leading-relaxed text-[#C7BFA9] lg:flex-row lg:items-start lg:justify-between">
            <p className="max-w-3xl">{CAFE_INFO.demoNoticeFull}</p>
            <p className="shrink-0 text-[#C7BFA9]/90">
              &copy; {year} Cup eBong Website Concept · Demonstration Only
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
