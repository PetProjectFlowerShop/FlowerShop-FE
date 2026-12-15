import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const location = useLocation();
  const previousPathname = useRef(location.pathname);

  useEffect(() => {
    if (previousPathname.current === location.pathname) return;

    previousPathname.current = location.pathname;

    const state = location.state as { scrollToCatalogResults?: boolean } | null;

    if (location.pathname === '/catalog' && state?.scrollToCatalogResults) {
      return;
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.state]);

  return null;
}
