import { useEffect } from 'react';

const SITE_URL = 'https://keerthienterprises.com';

// Set a <meta> tag's content if the tag exists in index.html.
const setMeta = (selector, value) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', value);
};

// Keeps the page title, description, canonical URL and the social-share
// (Open Graph / Twitter) tags in step with the page being viewed.
const useSEO = ({ title, description, canonical }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[name="twitter:title"]', title);
    }
    if (description) {
      setMeta('meta[name="description"]', description);
      setMeta('meta[property="og:description"]', description);
      setMeta('meta[name="twitter:description"]', description);
    }
    if (canonical) {
      // Search engines expect an absolute canonical URL.
      const url = canonical.startsWith('http') ? canonical : `${SITE_URL}${canonical === '/' ? '/' : canonical}`;
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
      setMeta('meta[property="og:url"]', url);
      setMeta('meta[name="twitter:url"]', url);
    }
  }, [title, description, canonical]);
};

export default useSEO;
