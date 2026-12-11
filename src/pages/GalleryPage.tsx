import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { GalleryMasonry } from '../components/gallery/GalleryMasonry';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';

export function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Editorial Gallery · Concept Photography"
        title="Interiors, Brews & Comforting Plates"
        description="Filter by mood and select any photograph to inspect full-screen details. Concept imagery shown here is illustrative until official cafe photography is provided."
      />

      <section className="bg-[#E9E1D0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <GalleryMasonry showFilters />

          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#20251D]/14 pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="font-editorial text-2xl font-medium text-[#20251D]">
                See real-time updates from the cafe on Instagram
              </p>
              <p className="mt-1 text-sm text-[#52574C]">
                Visit the official Instagram profile {CAFE_INFO.instagramHandle} for authentic cafe photos and announcements.
              </p>
            </div>
            <a
              href={CAFE_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#20251D] px-6 py-2.5 text-sm font-medium text-[#E9E1D0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#A66D42]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Open {CAFE_INFO.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
