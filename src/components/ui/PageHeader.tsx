import React from 'react';
import { Reveal } from './Reveal';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <section className="bg-[#20251D] pt-32 pb-16 text-[#E9E1D0] sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.12em] text-[#879071]">
            {kicker}
          </p>
          <h1 className="mt-4 max-w-3xl font-editorial text-[clamp(2.5rem,4.8vw,4.25rem)] leading-[1.06] font-medium text-[#F3EDE0]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed tracking-[0.01em] text-[#E9E1D0]/80 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
