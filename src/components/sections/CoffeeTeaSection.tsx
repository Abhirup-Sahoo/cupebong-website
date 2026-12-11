import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../../data/cafeData';
import { AppLink } from '../../lib/router';
import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';

export function CoffeeTeaSection() {
  return (
    <section
      id="coffee-tea"
      aria-labelledby="coffee-tea-heading"
      className="bg-[#20251D] py-20 text-[#E9E1D0] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Atmospheric Concept Visual */}
          <Reveal className="flex flex-col lg:col-span-6">
            <EditorialImage
              src={CAFE_IMAGES.coffeeTeaCraft}
              alt="Illustrative concept visual of a stoneware cup of latte art beside a glass teapot of steaming amber Darjeeling tea on weathered teak wood"
              className="aspect-[4/3] w-full rounded-sm lg:h-full lg:aspect-auto"
              imgClassName="hover:scale-[1.03]"
              fallbackTitle="Coffee & Tea Rituals"
            />
            <p className="mt-3 text-xs text-[#C7BFA9]/80">
              Illustrative concept visual (not an actual cafe photograph)
            </p>
          </Reveal>

          {/* Editorial Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="text-xs font-medium tracking-[0.12em] text-[#879071]">
                {CAFE_INFO.tagline}
              </p>
              <h2
                id="coffee-tea-heading"
                className="mt-4 font-editorial text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#F3EDE0]"
              >
                Where Roasted Depth Meets the Fragrance of the Hills
              </h2>
              <p className="mt-6 text-[0.975rem] leading-[1.75] tracking-[0.01em] text-[#E9E1D0]/82">
                Some days call for the rich crema of a freshly pulled espresso; others ask for the delicate amber liquor of whole-leaf tea steeped slowly in glass. Both traditions share the same table here — crafted with patience and served without rush.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E9E1D0]/16 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-editorial text-2xl font-medium text-[#F3EDE0]">
                    The Coffee Table
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-[#C7BFA9]">
                    Balanced espresso classics, velvety milk pours, and crisp iced brews for warm Kolkata days and focused mornings.
                  </p>
                </div>
                <div>
                  <h3 className="font-editorial text-2xl font-medium text-[#F3EDE0]">
                    The Tea Pot
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-[#C7BFA9]">
                    Aromatic Darjeeling infusions and comforting spiced cups steeped to accompany unhurried afternoon conversation.
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <AppLink
                  to="/menu"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-sm border border-[#E9E1D0]/38 px-6 py-2.5 text-sm font-medium tracking-[0.03em] text-[#F3EDE0] transition-colors duration-200 hover:border-[#A66D42] hover:bg-[#A66D42]"
                >
                  <span>Browse Coffee &amp; Tea Samples</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
