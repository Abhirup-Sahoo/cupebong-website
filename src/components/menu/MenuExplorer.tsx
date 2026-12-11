import React, { useMemo, useState } from 'react';
import {
  MENU_CATEGORIES,
  MENU_DEMO_DISCLAIMER,
  MENU_ITEMS,
  type MenuCategoryId,
} from '../../data/menuData';
import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';

interface MenuExplorerProps {
  compact?: boolean;
}

export function MenuExplorer({ compact = false }: MenuExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('coffee-beverages');

  const currentCategory = useMemo(
    () =>
      MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory]
  );

  const visibleItems = useMemo(() => {
    const items = MENU_ITEMS.filter((item) => item.category === activeCategory);
    return compact ? items.slice(0, 4) : items;
  }, [activeCategory, compact]);

  return (
    <div>
      {/* Clear Top-of-Menu Sample Notice */}
      <p className="mb-6 rounded-sm border border-[#20251D]/14 bg-[#F3EDE0] px-4 py-3.5 text-xs leading-relaxed text-[#52574C]">
        {MENU_DEMO_DISCLAIMER}
      </p>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex flex-wrap gap-2 border-b border-[#20251D]/15 pb-5"
      >
        {MENU_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`menu-panel-${category.id}`}
              id={`menu-tab-${category.id}`}
              onClick={() => setActiveCategory(category.id)}
              className={`min-h-[44px] rounded-sm px-4 py-2 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isActive
                  ? 'bg-[#20251D] text-[#E9E1D0]'
                  : 'bg-[#F3EDE0] text-[#20251D]/80 hover:bg-[#DDD3BE] hover:text-[#20251D]'
              }`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {/* Category Editorial Panel */}
      <div
        role="tabpanel"
        id={`menu-panel-${currentCategory.id}`}
        aria-labelledby={`menu-tab-${currentCategory.id}`}
        className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Feature Frame */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-sm border border-[#20251D]/12 bg-[#F3EDE0]">
            <EditorialImage
              src={currentCategory.featuredImage}
              alt={currentCategory.featuredAlt}
              className="aspect-[4/3] w-full"
              imgClassName="hover:scale-[1.03]"
              fallbackTitle={currentCategory.title}
            />
            <div className="p-6 sm:p-7">
              <p className="text-xs tracking-[0.08em] text-[#666F52]">
                Sample Category · Illustrative Visual
              </p>
              <h3 className="mt-2 font-editorial text-3xl font-medium text-[#20251D]">
                {currentCategory.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#A66D42]">
                {currentCategory.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#52574C]">
                {currentCategory.editorialNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Editorial Menu Ledger */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#20251D]/14 border-t border-b border-[#20251D]/14">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04} y={10}>
                <article className="group py-6 transition-colors first:pt-5 last:pb-5">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h4 className="font-editorial text-2xl font-medium text-[#20251D] transition-colors group-hover:text-[#A66D42]">
                      {item.name}
                    </h4>
                    <span className="text-xs font-medium tracking-[0.04em] text-[#A66D42] whitespace-nowrap shrink-0">
                      {item.priceDisplay}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52574C]">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#666F52]">
                    <span>{item.dietary}</span>
                    <span aria-hidden="true">·</span>
                    <span>Unverified Sample Item</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
