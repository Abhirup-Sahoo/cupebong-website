import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, MapPin, Instagram } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ALL_ROUTES, CAFE_INFO, NAV_ITEMS } from '../../data/cafeData';
import { AppLink, useRouter } from '../../lib/router';

export function Navbar() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const isHome = path === '/';
  const isSolid = !isHome || scrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    const firstLink = drawerRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isSolid
          ? 'bg-[#20251D]/98 border-b border-[#E9E1D0]/14 text-[#E9E1D0]'
          : 'bg-gradient-to-b from-[#171B15]/75 to-transparent text-[#E9E1D0]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:h-20 lg:px-12">
        {/* Zone 1: Single-element brand wordmark */}
        <AppLink
          to="/"
          aria-current={path === '/' ? 'page' : undefined}
          className="font-editorial text-2xl font-medium tracking-[0.02em] text-[#E9E1D0] whitespace-nowrap shrink-0 sm:text-[1.75rem]"
        >
          {CAFE_INFO.wordmark}
        </AppLink>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = path === item.path;
            return (
              <AppLink
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                data-active={active ? 'true' : 'false'}
                className={`editorial-link py-1 text-[0.875rem] tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'text-[#E9E1D0]'
                    : 'text-[#E9E1D0]/78 hover:text-[#E9E1D0]'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Desktop) + Mobile menu toggle */}
        <div className="flex items-center shrink-0">
          <AppLink
            to="/contact"
            aria-current={path === '/contact' ? 'page' : undefined}
            className={`hidden min-h-[40px] items-center justify-center rounded-sm border px-5 py-2 text-[0.8125rem] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 lg:inline-flex ${
              path === '/contact'
                ? 'border-[#A66D42] bg-[#A66D42] text-[#F3EDE0]'
                : 'border-[#E9E1D0]/40 bg-transparent text-[#E9E1D0] hover:border-[#A66D42] hover:bg-[#A66D42] hover:text-[#F3EDE0]'
            }`}
          >
            Contact
          </AppLink>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#E9E1D0] transition-colors hover:bg-[#E9E1D0]/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-[#E9E1D0]/14 bg-[#20251D] px-6 py-8 text-[#E9E1D0] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E9E1D0]/12">
              {ALL_ROUTES.map((item) => {
                const active = path === item.path;
                return (
                  <AppLink
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[52px] items-center justify-between py-3 font-editorial text-3xl tracking-wide transition-colors ${
                      active ? 'text-[#A66D42]' : 'text-[#E9E1D0] hover:text-[#A66D42]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </AppLink>
                );
              })}
            </nav>

            <div className="mt-10 border-t border-[#E9E1D0]/14 pt-8">
              <p className="text-xs tracking-[0.08em] text-[#C7BFA9]">
                {CAFE_INFO.neighborhood}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#E9E1D0]/85">
                {CAFE_INFO.shortAddress}
              </p>

              <div className="mt-6 flex flex-col gap-2">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#E9E1D0] hover:text-[#A66D42]"
                >
                  <Phone className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                  <span className="tabular-nums">{CAFE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CAFE_INFO.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#E9E1D0] hover:text-[#A66D42]"
                >
                  <MapPin className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                </a>
                <a
                  href={CAFE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#E9E1D0] hover:text-[#A66D42]"
                >
                  <Instagram className="h-4 w-4 text-[#A66D42]" aria-hidden="true" />
                  <span>{CAFE_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
