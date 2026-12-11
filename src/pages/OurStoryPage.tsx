import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/cafeData';
import { AppLink } from '../lib/router';
import { EditorialImage } from '../components/ui/EditorialImage';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';

const CULTURAL_NOTES = [
  {
    index: '01.',
    heading: 'The Art of Bengali Adda',
    body: 'Adda is Kolkata’s finest informal tradition — unscripted conversation where cinema, books, neighborhood stories, and quiet silences all share the same table. Our spatial concept celebrates comfortable seating and warm daylight that invite guests to stay awhile.',
  },
  {
    index: '02.',
    heading: 'Coffee & Tea Side by Side',
    body: 'Some companions arrive craving a rich flat white; others want a glass pot of golden Darjeeling tea. Honoring both traditions equally keeps every table welcoming and unhurried.',
  },
  {
    index: '03.',
    heading: 'Darjeeling-Inspired Comfort Food',
    body: 'From steamed baskets to warm bowls and simple morning toast, hillside-inspired comfort plates bring gentle warmth to South Kolkata’s cafe lifestyle.',
  },
  {
    index: '04.',
    heading: 'A Neighborhood Living Room',
    body: 'Positioned beside Byloom in Hindustan Park, Cup eBong sits inside one of Kolkata’s most characterful cultural quarters — a natural meeting point for friends, families, and happy paws.',
  },
];

export function OurStoryPage() {
  return (
    <>
      <PageHeader
        kicker="Our Ethos · Hindustan Park, Kolkata"
        title="Come as Friends, Leave as Family."
        description="A closer look at the cultural influences, hospitality values, and neighborhood warmth inspiring this Cup eBong website concept."
      />

      {/* Editorial Opening */}
      <section className="bg-[#E9E1D0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Spirit &amp; Atmosphere
              </p>
              <h2 className="mt-4 font-editorial text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.08] font-medium text-[#20251D]">
                A Quiet Pause in the Heart of South Kolkata
              </h2>
              <div className="mt-6 space-y-5 text-[0.975rem] leading-[1.78] text-[#52574C]">
                <p>
                  Hindustan Park carries an unmistakable charm: mature trees shading residential lanes, handloom ateliers just a few doors away, and neighborhood corners where conversations rarely feel rushed.
                </p>
                <p>
                  Guided by the spirit of <strong className="font-medium text-[#20251D]">{CAFE_INFO.tagline}</strong> and <strong className="font-medium text-[#20251D]">{CAFE_INFO.secondaryMessage}</strong>, this editorial concept reflects a modern urban cafe rooted in warmth rather than haste — blending brewed coffee, loose-leaf tea, comforting Darjeeling-inspired plates, and pet-friendly hospitality.
                </p>
                <p className="text-xs leading-relaxed text-[#666F52]">
                  Note: Because this is an independent demonstration concept, no historical dates, founder biographies, or unverified brand stories have been invented.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col lg:col-span-6">
              <EditorialImage
                src={CAFE_IMAGES.heroInterior}
                alt="Illustrative concept visual of a sunlit Kolkata cafe interior with deep forest green plaster walls, cane chairs, and warm timber tables"
                className="aspect-[16/11] w-full rounded-sm lg:h-full lg:aspect-auto"
                fallbackTitle="Cup eBong Atmosphere"
              />
              <p className="mt-3 text-xs text-[#666F52]">
                Illustrative concept visual (not an actual photograph of Cup eBong Cafe)
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Cultural Pillars */}
      <section className="border-t border-[#20251D]/12 bg-[#F3EDE0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
              What Defines the Experience
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08] font-medium text-[#20251D]">
              Four Pillars of Warm Hospitality
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-[#20251D]/14 pt-10 md:grid-cols-2">
            {CULTURAL_NOTES.map((note, idx) => (
              <Reveal key={note.index} delay={idx * 0.05}>
                <article className="border-b border-[#20251D]/12 pb-8">
                  <p className="font-editorial text-2xl font-medium text-[#A66D42]">
                    {note.index}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-medium text-[#20251D]">
                    {note.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#52574C]">
                    {note.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-wrap items-center gap-4">
            <AppLink
              to="/menu"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#20251D] px-6 py-2.5 text-sm font-medium text-[#E9E1D0] transition-colors hover:bg-[#A66D42]"
            >
              <span>Explore Sample Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
            <AppLink
              to="/contact"
              className="editorial-link inline-flex min-h-[46px] items-center px-2 text-sm font-medium text-[#20251D] hover:text-[#A66D42]"
            >
              Plan Your Visit to Hindustan Park
            </AppLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
