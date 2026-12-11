import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../../data/cafeData';
import { AppLink } from '../../lib/router';
import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';

export function PawFriendlySection() {
  return (
    <section
      id="paw-friendly"
      aria-labelledby="paw-friendly-heading"
      className="bg-[#E9E1D0] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Paw-Friendly Hospitality
              </p>
              <h2
                id="paw-friendly-heading"
                className="mt-4 font-editorial text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] font-medium text-[#20251D]"
              >
                Good Food. Great Company. Happy Paws.
              </h2>
              <p className="mt-6 text-[0.975rem] leading-[1.75] text-[#52574C]">
                Cup eBong Cafe is known in Hindustan Park for its warm, pet-friendly hospitality — celebrating relaxed coffee, tea, and comforting food alongside four-legged companions.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#52574C]">
                Official pet entry guidelines, seating zones, and any pet-specific amenities have not been published on this demonstration site. Please call{' '}
                <a
                  href={CAFE_INFO.phoneHref}
                  className="font-medium text-[#20251D] underline decoration-[#A66D42]/60 underline-offset-4 hover:text-[#A66D42]"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>{' '}
                before visiting to confirm current pet-friendly arrangements.
              </p>

              <div className="mt-9">
                <AppLink
                  to="/paw-friendly"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-sm bg-[#20251D] px-6 py-2.5 text-sm font-medium tracking-[0.03em] text-[#E9E1D0] transition-colors duration-200 hover:bg-[#A66D42] hover:text-[#F3EDE0]"
                >
                  <span>Explore Paw-Friendly Experience</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>
            </Reveal>
          </div>

          {/* Image Column */}
          <Reveal delay={0.1} className="flex flex-col lg:col-span-7">
            <EditorialImage
              src={CAFE_IMAGES.pawFriendly}
              alt="Illustrative concept visual of a calm golden retriever resting on terracotta and patterned cafe tiles beside a wooden table and potted greenery"
              className="aspect-[4/3] w-full rounded-sm lg:h-full lg:aspect-auto"
              imgClassName="hover:scale-[1.02]"
              fallbackTitle="Happy Paws Welcome"
            />
            <p className="mt-3 text-xs text-[#666F52]">
              Illustrative concept visual (not an actual cafe photograph) · Confirm current pet policies directly with Cup eBong Cafe
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
