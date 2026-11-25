import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView, analyticsActive, analyticsConfigured } from '@/lib/analytics';

/** Service/portfolio events per route; page_view only for the page load (only runs while the visitor has opted in). */
function RouteTracker() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    // First run = the page load (our page_view). Later runs = router navigations: the stream's history-change page_view covers those.
    const isLoad = first.current; first.current = false;
    if (analyticsActive()) trackPageView(pathname, isLoad);
  }, [pathname]);
  return null;
}

/** Renders nothing visible. There is no consent banner, popup or overlay on this site: analytics are opt-in via the footer "Cookie Settings". */
export default function AnalyticsRouteTracker() {
  return analyticsConfigured() ? <RouteTracker /> : null;
}
