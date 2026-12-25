import { useEffect } from 'react';

export const SITE = {
  name: 'Nnaya Divine Reach Services',
  shortName: 'NDRS',
  tagline: 'Supporting Growth, Inspiring Change',
  url: 'https://nnayadivinereachservices.com',
  defaultImage: 'https://nnayadivinereachservices.com/social/home.jpg',
};

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Keeps the browser tab title and the document metadata in step with the route.
 * NOTE: this runs in the browser. Crawlers that do not execute JavaScript (most social
 * preview bots) need the same tags rendered at hosting level for every route.
 */
export function usePageMeta({ title, description, path, image, noindex, jsonLd }: PageMeta) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';
  useEffect(() => {
    const canonical = `${SITE.url}${path === '/' ? '/' : path}`;
    const shareImage = image || SITE.defaultImage;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );
    setLink('canonical', canonical);

    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE.name);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', shareImage);
    setMeta('property', 'og:image:secure_url', shareImage);
    setMeta('property', 'og:image:type', 'image/jpeg');
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt', `${SITE.name} — ${SITE.tagline}`);
    setMeta('property', 'og:locale', 'en_CA');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', shareImage);
    setMeta('name', 'twitter:image:alt', `${SITE.name} — ${SITE.tagline}`);

    const id = 'ndrs-page-jsonld';
    document.getElementById(id)?.remove();
    if (ld) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.textContent = ld;
      document.head.appendChild(script);
    }
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [title, description, path, image, noindex, ld]);
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}