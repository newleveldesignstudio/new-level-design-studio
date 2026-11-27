import { useEffect, useState } from 'react';
import { readConsent, CONSENT_SYNC_EVENT, type ConsentChoice } from '@/lib/consent';
import { setAnalyticsConsent } from '@/lib/analytics';

/**
 * Inline analytics preference, rendered inside the footer when the visitor opens "Cookie Settings".
 * It is part of the normal page flow: never fixed, never an overlay, never opened automatically. Analytics stay OFF until
 * the visitor presses "Accept Analytics" here. Wording adapted from the owner-approved 2026-11-13 text to a single analytics provider; Option B wording approved by the owner 2026-11-25.
 */
export const ANALYTICS_PANEL_ID = 'analytics-settings';

export default function AnalyticsSettingsPanel() {
  const [choice, setChoice] = useState<ConsentChoice | null>(() => readConsent());
  useEffect(() => {
    // Another tab changed the choice (analytics.ts already applied it): just reflect it here.
    const sync = () => setChoice(readConsent());
    window.addEventListener(CONSENT_SYNC_EVENT, sync);
    return () => window.removeEventListener(CONSENT_SYNC_EVENT, sync);
  }, []);

  const choose = (c: ConsentChoice) => { setAnalyticsConsent(c); setChoice(c); };
  const selected = { background: 'var(--charcoal)', color: 'var(--surface)' } as const;
  const btn = { flex: '0 1 220px', minWidth: 0, padding: '14px 20px', letterSpacing: '0.12em' } as const;

  return (
    <div id={ANALYTICS_PANEL_ID} role="group" aria-label="Analytics settings" className="mt-8" style={{ borderTop: '1px solid var(--silver-grey)', paddingTop: 24, maxWidth: 640 }}>
      <p className="font-sans" style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 600, lineHeight: 1.3, color: 'var(--charcoal)' }}>Your privacy matters</p>
      <p className="font-sans" style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--charcoal)' }}>
        We use optional analytics from Google Analytics to understand how visitors use this website. If you accept, Google Analytics sets cookies and collects pseudonymous usage data: the pages you view, the buttons and links you click, when you start or submit the contact form (including the service category you choose), and standard device, browser and approximate-location information. The contact details and message you type into the form are not sent to Google Analytics. Analytics stay off unless you accept, and you can change your choice here at any time. <a href="/privacy/#cookies" style={{ textDecoration: 'underline' }}>Privacy Policy</a>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
        <button type="button" className="btn-secondary" style={{ ...btn, ...(choice === 'granted' ? selected : null) }} data-consent="granted" aria-pressed={choice === 'granted'} onClick={() => choose('granted')}>Accept Analytics</button>
        <button type="button" className="btn-secondary" style={{ ...btn, ...(choice === 'denied' ? selected : null) }} data-consent="denied" aria-pressed={choice === 'denied'} onClick={() => choose('denied')}>Decline</button>
      </div>
    </div>
  );
}
