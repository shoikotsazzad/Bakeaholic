import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the hash element after route navigation.
 * Place this inside BrowserRouter so it has access to useLocation.
 */
const HashScroller = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait for the new page to render, then scroll to the element
      const id = hash.replace('#', '');
      const attempt = (tries = 0) => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries < 10) {
          setTimeout(() => attempt(tries + 1), 80);
        }
      };
      setTimeout(() => attempt(), 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
};

export default HashScroller;
