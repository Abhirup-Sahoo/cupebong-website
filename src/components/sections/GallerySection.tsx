import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../../lib/router';
import { GalleryMasonry } from '../gallery/GalleryMasonry';
import { Reveal } from '../ui/Reveal';

export function GallerySection() {
  return (
    <section
      id="gallery-preview"
      aria-labelledby="gallery-section-heading"
      className="border-t border-[#20251D]/12 bg-[#F3EDE0] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
              Visual Journal · Concept Photography
            </p>
            <h2
              id="gallery-section-heading"
              className="mt-3 font-editorial text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] font-medium text-[#20251D]"
            >
              Light, Ceramics &amp; Comforting Plates
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52574C] sm:text-base">
              Select any frame to view in full screen and step through the textures of our cafe concept — interiors, brews, comforting plates, and calm paw-friendly corners.
            </p>
          </div>

          <AppLink
            to="/gallery"
            className="editorial-link inline-flex items-center gap-2 text-sm font-medium tracking-[0.02em] text-[#20251D] whitespace-nowrap shrink-0 hover:text-[#A66D42]"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </Reveal>

        <div className="mt-12">
          <GalleryMasonry showFilters />
        </div>
      </div>
    </section>
  );
}
