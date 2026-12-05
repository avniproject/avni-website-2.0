/**
 * Google Analytics 4
 * Off until NEXT_PUBLIC_GA_MEASUREMENT_ID is set in Netlify. Sends one page view per page
 * (including moves between pages without a reload), and the actions that matter: clicks on
 * Get started and Book a demo; form results are sent by the forms themselves via track().
 */

'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { GA_MEASUREMENT_ID, track } from '@/lib/analytics';

let configured = false;

function gtagReady() {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  if (!configured) {
    configured = true;
    (window.gtag as unknown as (...a: unknown[]) => void)('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
  }
}

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // a page view on every page, the first one included
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    gtagReady();
    const query = searchParams.toString();
    window.gtag('event', 'page_view', {
      page_path: pathname + (query ? `?${query}` : ''),
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname, searchParams]);

  // clicks on the main calls to action, wherever they are on the site
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('a, button');
      if (!el) return;
      const label = (el.textContent || '').trim().slice(0, 60);
      const named = el.getAttribute('data-analytics');
      if (named) track(named, { link_text: label });
      else if (el instanceof HTMLAnchorElement && /\/signup\/?(\?|$)/.test(new URL(el.href, location.href).pathname + new URL(el.href, location.href).search)) {
        track('get_started_click', { link_text: label });
      }
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!GA_MEASUREMENT_ID) return null;
  return <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />;
}
