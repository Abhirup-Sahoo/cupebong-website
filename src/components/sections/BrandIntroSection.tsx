import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAFE_IMAGES } from '../../data/cafeData';
import { AppLink } from '../../lib/router';
import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';

const PILLARS = [
  {
    index: '01.',
    title: 'Bengali Adda Culture',
    description:
      'Unhurried conversations over steaming cups, where an afternoon visit naturally stretches into early evening.',
  },
  {
    index: '02.',
    title: 'Darjeeling-Inspired Comfort',
    description:
      'Fragrant leaf teas and warm, familiar comfort food designed to pair effortlessly with South Kolkata weather and company.',
  },
  {
    index: '03.',
    title: 'Neighborhood Warmth',
    description:
      'Tucked beside Byloom in Hindustan Park, conceived as a relaxed, pet-friendly living room for friends, readers, and families.',
  },
];

export function BrandIntroSection() {
  return (
    <section
      id="brand-intro"
      aria-labelledby="brand-intro-heading"
      className="bg-[#E9E1D0] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Warm Hospitality · Hindustan Park
              </p>
              <h2
                id="brand-intro-heading"
                className="mt-4 max-w-xl font-editorial text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#20251D]"
              >
                Come as Friends, Leave as Family.
              </h2>

              <div className="mt-7 max-w-2xl space-y-5 text-[0.975rem] leading-[1.75] text-[#52574C]">
                <p>
                  In Kolkata, the best hours are rarely measured by the clock. They unfold over a fresh pour of coffee, a pot of fragrant tea, and the easy rhythm of <em className="font-editorial text-lg text-[#20251D]">adda</em> — stories traded across timber tables, quiet afternoons with a book, and laughter shared among old friends.
                </p>
                <p>
                  Inspired by the welcoming spirit of Cup eBong Cafe in Hindustan Park, this experience brings together modern urban cafe ease, Darjeeling-inspired comfort plates, and the genuine warmth of a neighborhood space where both guests and their four-legged companions feel right at home.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mt-10">
              <div className="divide-y divide-[#20251D]/14 border-t border-b border-[#20251D]/14">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-editorial text-xl font-medium text-[#A66D42]">
                        {pillar.index}{' '}
                      </span>
                      <span className="font-editorial text-xl font-medium text-[#20251D]">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#52574C] sm:col-span-7">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <AppLink
                  to="/our-story"
                  className="editorial-link inline-flex items-center gap-2 text-sm font-medium tracking-[0.02em] text-[#20251D] transition-colors hover:text-[#A66D42]"
                >
                  <span>Explore Our Story &amp; Atmosphere</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>
            </Reveal>
          </div>

          {/* Editorial Vertical Portrait */}
          <Reveal delay={0.1} className="flex flex-col lg:col-span-5">
            <EditorialImage
              src={CAFE_IMAGES.addaCorner}
              alt="Illustrative concept visual of a quiet sunlit reading corner in a Kolkata cafe with a woven cane chair and ceramic tea cups"
              className="aspect-[3/4] w-full rounded-sm lg:h-full lg:aspect-auto"
              imgClassName="hover:scale-[1.02]"
              fallbackTitle="The Spirit of Adda"
            />
            <p className="mt-3 text-xs text-[#666F52]">
              Quiet corners &amp; unhurried afternoons · Illustrative concept visual (not an actual cafe photo)
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
