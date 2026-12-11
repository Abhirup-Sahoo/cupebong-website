import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CAFE_IMAGES, CAFE_INFO } from '../../data/cafeData';
import { AppLink } from '../../lib/router';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const handleDiscoverClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('brand-intro');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="Cup eBong Cafe Hero"
      className="relative flex min-h-[88vh] w-full items-end overflow-hidden bg-[#171B15] pt-28 pb-14 sm:min-h-[92vh] sm:pt-32 sm:pb-20 lg:min-h-screen lg:pb-24"
    >
      {/* Background Editorial Visual */}
      <div className="absolute inset-0">
        <img
          src={CAFE_IMAGES.heroInterior}
          alt="Illustrative concept visual of a warm sunlit independent South Kolkata cafe interior with deep forest green walls, wooden louvered shutters, cane chairs, and ceramic coffee cups"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured multi-stop scrim ensuring WCAG AA/AAA text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171B15]/92 via-[#171B15]/54 to-[#171B15]/40"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="flex flex-wrap items-center gap-2 text-xs tracking-[0.12em] text-[#E9E1D0]/85 sm:text-[0.8125rem]">
              <span>{CAFE_INFO.neighborhood}</span>
              <span aria-hidden="true">·</span>
              <span>{CAFE_INFO.tagline}</span>
            </p>

            <h1 className="mt-4 max-w-3xl font-editorial text-[clamp(2.45rem,5.4vw,4.85rem)] leading-[1.04] font-medium tracking-[-0.01em] text-[#F3EDE0] sm:mt-5">
              More Than Coffee. A Little More Like Home.
            </h1>

            <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed tracking-[0.01em] text-[#E9E1D0]/88 sm:mt-6 sm:text-lg">
              Discover a warm cafe experience where coffee, tea, comforting food and good conversations come together.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <AppLink
                to="/menu"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#A66D42] px-7 py-3 text-sm font-medium tracking-[0.03em] text-[#F3EDE0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#8B5731] sm:w-auto"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>

              <a
                href="#brand-intro"
                onClick={handleDiscoverClick}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-[#E9E1D0]/45 bg-[#20251D]/35 px-7 py-3 text-sm font-medium tracking-[0.03em] text-[#F3EDE0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#E9E1D0] hover:bg-[#20251D]/70 sm:w-auto"
              >
                Discover Our Cafe
              </a>
            </div>
          </motion.div>

          {/* Quiet Location Coordinate on Desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="hidden border-t border-[#E9E1D0]/22 pt-5 text-right text-xs leading-relaxed tracking-[0.03em] text-[#E9E1D0]/78 lg:col-span-4 lg:block"
          >
            <p className="text-[#F3EDE0]">58 E, Ground Floor, beside Byloom</p>
            <p className="mt-0.5">Hindustan Park, Kolkata 700029</p>
            <p className="mt-2 text-[#C7BFA9]">Independent Concept · Illustrative Visual</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
