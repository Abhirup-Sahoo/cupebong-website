import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ROUTE_SEO, type RoutePath } from '../data/cafeData';

interface RouterContextValue {
  path: RoutePath;
  navigate: (to: RoutePath, hash?: string) => void;
}

const VALID_PATHS: RoutePath[] = [
  '/',
  '/menu',
  '/our-story',
  '/paw-friendly',
  '/gallery',
  '/contact',
];

function normalizePath(raw: string): RoutePath {
  const cleaned = raw.replace(/\/+$/, '') || '/';
  return (VALID_PATHS.includes(cleaned as RoutePath) ? cleaned : '/') as RoutePath;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

function updateMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );

  const navigate = useCallback((to: RoutePath, hash?: string) => {
    const targetUrl = hash ? `${to}#${hash}` : to;
    if (window.location.pathname !== to || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', targetUrl);
    }
    setPath(to);

    if (hash) {
      window.requestAnimationFrame(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[path] || ROUTE_SEO['/'];
    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', seo.description);

    const canonicalUrl = `${window.location.origin}${path === '/' ? '/' : path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: RoutePath;
  hash?: string;
}

export function AppLink({ to, hash, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const href = hash ? `${to}#${hash}` : to;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to, hash);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
