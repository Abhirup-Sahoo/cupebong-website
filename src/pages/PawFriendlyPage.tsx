import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/cafeData';
import { EditorialImage } from '../components/ui/EditorialImage';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';

const THOUGHTFUL_NOTES = [
  {
    index: '01.',
    title: 'Pet-Friendly Hospitality',
    body: 'Cup eBong Cafe is recognized in Hindustan Park for welcoming guests in a pet-friendly cafe setting.',
  },
  {
    index: '02.',
    title: 'Policies Unverified Here',
    body: 'This independent concept does not state official pet entry rules, leash or size requirements, designated seating zones, or pet-specific menu items. Please confirm directly with the cafe.',
  },
  {
    index: '03.',
    title: 'Check Ahead Before Visiting',
    body: 'A quick phone call or WhatsApp message to +91 98743 66645 is the best way to verify current pet-friendly seating availability and any house preferences.',
  },
];

export function PawFriendlyPage() {
  return (
    <>
      <PageHeader
        kicker="Paw-Friendly Cafe Experience"
        title="Good Food. Great Company. Happy Paws."
        description="Celebrating a welcoming South Kolkata cafe spirit — with transparent guidance to verify current pet arrangements directly with the cafe."
      />

      <section className="bg-[#E9E1D0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col lg:col-span-7">
              <EditorialImage
                src={CAFE_IMAGES.pawFriendly}
                alt="Illustrative concept visual of a golden retriever resting on terracotta cafe tiles beside a wooden table and indoor plants"
                className="aspect-[4/3] w-full rounded-sm lg:h-full lg:aspect-auto"
                fallbackTitle="Happy Paws at Cup eBong"
              />
              <p className="mt-3 text-xs text-[#666F52]">
                Illustrative concept visual (not an actual photograph of Cup eBong Cafe)
              </p>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col justify-center lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Shared Warmth
              </p>
              <h2 className="mt-4 font-editorial text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#20251D]">
                Slow Afternoons Are Better Together
              </h2>
              <p className="mt-5 text-[0.975rem] leading-[1.78] text-[#52574C]">
                Whether pausing after a walk around Hindustan Park or meeting friends for afternoon tea, pet-friendly hospitality brings an approachable, neighborhood warmth to the cafe experience.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#666F52]">
                Note: Specific pet admission rules, indoor/outdoor seating arrangements, and pet services are unverified on this demonstration website and must be confirmed directly with Cup eBong Cafe.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#20251D] px-5 py-2.5 text-sm font-medium text-[#E9E1D0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#A66D42]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call to Confirm</span>
                </a>
                <a
                  href={CAFE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#20251D]/28 px-5 py-2.5 text-sm font-medium text-[#20251D] whitespace-nowrap shrink-0 transition-colors hover:border-[#20251D] hover:bg-[#F3EDE0]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[#20251D]/12 bg-[#F3EDE0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {THOUGHTFUL_NOTES.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.06}>
                <article className="border-t border-[#20251D]/16 pt-6">
                  <span className="font-editorial text-2xl font-medium text-[#A66D42]">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#20251D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52574C]">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
