import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { MENU_DEMO_DISCLAIMER } from '../data/menuData';
import { MenuExplorer } from '../components/menu/MenuExplorer';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';

export function MenuPage() {
  return (
    <>
      <PageHeader
        kicker="Sample Concept Menu · Six Categories"
        title="Coffee. Tea. Lots More."
        description="Explore illustrative categories crafted for this independent Cup eBong website concept — from pour-overs and Darjeeling leaf teas to comforting hillside plates and bakes."
      />

      <section className="bg-[#E9E1D0] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <MenuExplorer />
        </div>
      </section>

      <section className="border-t border-[#20251D]/12 bg-[#F3EDE0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.12em] text-[#666F52]">
                Verify Directly With the Cafe
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#20251D] sm:text-4xl">
                Looking for Today’s Official Menu or Dietary Details?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52574C]">
                {MENU_DEMO_DISCLAIMER} This demonstration site does not process online orders or display verified in-cafe prices.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#20251D] px-5 py-2.5 text-sm font-medium text-[#E9E1D0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#A66D42]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {CAFE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#20251D]/28 px-5 py-2.5 text-sm font-medium text-[#20251D] whitespace-nowrap shrink-0 transition-colors hover:border-[#20251D] hover:bg-[#E9E1D0]"
              >
                <MessageCircle className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
