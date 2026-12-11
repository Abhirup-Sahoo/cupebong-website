import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  GALLERY_CATEGORIES,
  GALLERY_CONCEPT_DISCLAIMER,
  GALLERY_PHOTOS,
  type GalleryCategory,
} from '../../data/galleryData';
import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';

interface GalleryMasonryProps {
  showFilters?: boolean;
}

export function GalleryMasonry({ showFilters = true }: GalleryMasonryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevious();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrevious, showNext]);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  return (
    <div>
      {/* Transparent Concept Visuals Notice */}
      <p className="mb-6 rounded-sm border border-[#20251D]/14 bg-[#E9E1D0]/70 px-4 py-3.5 text-xs leading-relaxed text-[#52574C]">
        {GALLERY_CONCEPT_DISCLAIMER}
      </p>

      {showFilters && (
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#20251D]/15 pb-5"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`min-h-[44px] rounded-sm px-4 py-2 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'bg-[#20251D] text-[#E9E1D0]'
                    : 'bg-[#F3EDE0] text-[#20251D]/80 hover:bg-[#DDD3BE] hover:text-[#20251D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Editorial Masonry Grid */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {filteredPhotos.map((photo, index) => (
          <Reveal key={photo.id} delay={(index % 3) * 0.06} y={14}>
            <figure className="group break-inside-avoid overflow-hidden rounded-sm border border-[#20251D]/12 bg-[#F3EDE0]">
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedIndex(index);
                }}
                aria-label={`Open ${photo.title} in full-screen gallery viewer`}
                className="block w-full text-left focus-visible:outline-none"
              >
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  className={`${photo.aspectClass} w-full`}
                  imgClassName="group-hover:scale-[1.04]"
                  fallbackTitle={photo.title}
                />
                <figcaption className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#666F52]">
                    <span>{photo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.note}</span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#20251D] transition-colors group-hover:text-[#A66D42]">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52574C]">
                    {photo.caption}
                  </p>
                </figcaption>
              </button>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#171B15]/94 p-4 sm:p-8"
          >
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }
              }
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#E9E1D0]/16 bg-[#20251D] text-[#E9E1D0]"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between border-b border-[#E9E1D0]/14 px-5 py-3 sm:px-6">
                <div className="flex items-center gap-2 text-xs text-[#C7BFA9]">
                  <span>{selectedPhoto.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#E9E1D0] transition-colors hover:bg-[#E9E1D0]/12"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#171B15] p-3 sm:p-6">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto max-w-full object-contain"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous image"
                      className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E9E1D0]/20 bg-[#20251D]/85 text-[#E9E1D0] transition-colors hover:border-[#A66D42] hover:bg-[#A66D42] sm:left-5"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E9E1D0]/20 bg-[#20251D]/85 text-[#E9E1D0] transition-colors hover:border-[#A66D42] hover:bg-[#A66D42] sm:right-5"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="border-t border-[#E9E1D0]/14 px-5 py-5 sm:px-6">
                <h3 className="font-editorial text-2xl font-medium text-[#E9E1D0]">
                  {selectedPhoto.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C7BFA9]">
                  {selectedPhoto.caption} — {selectedPhoto.note} (not an actual photograph of Cup eBong Cafe).
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
