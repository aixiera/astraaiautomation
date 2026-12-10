import { useEffect } from 'react';

// Adds JSON-LD <script> tags for the current route (client-side navigation).
// Tags written into the static HTML at build time (data-prerendered) are replaced, not duplicated.
export default function useJsonLd(list) {
  const key = JSON.stringify(list || []);
  useEffect(() => {
    document.head.querySelectorAll('script[data-prerendered]').forEach(el => el.remove());
    const els = (JSON.parse(key)).map(obj => {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.dataset.route = '1';
      el.textContent = JSON.stringify(obj);
      document.head.appendChild(el);
      return el;
    });
    return () => els.forEach(el => el.remove());
  }, [key]);
}
