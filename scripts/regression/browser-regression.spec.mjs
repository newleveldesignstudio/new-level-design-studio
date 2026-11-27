// Browser regression suite for the NLDS remediation build (Playwright library API).
// Run:  BASE_URL=http://127.0.0.1:4173 node browser-regression.spec.mjs   (build with a DUMMY id: VITE_GA4_ID=G-TEST000000 npm run build:full && npx vite preview --port 4173)
// Safety: EVERY Google/PostHog request is aborted after being counted; the Netlify form POST is fulfilled by the test. Nothing reaches real services.
// Selectors verified against the implementation on 2026-11-25: "Send Inquiry", "Inquiry Received", role=alert, #contact-name/#contact-email/#contact-message,
// footer button "Cookie Settings", panel #analytics-settings with buttons "Accept Analytics" / "Decline".
import { createRequire } from 'node:module';
// Resolve Playwright from the directory you run this in (the remediation worktree), so no global install or copy is needed.
const { chromium } = createRequire(process.cwd() + '/')('playwright');
const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const out = []; const rec = (id, name, ok, d = '') => { out.push({ id, ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${id}  ${name}${ok ? '' : '  <- ' + d}`); };
const VIEWPORTS = [{ w: 375, h: 812 }, { w: 768, h: 1024 }, { w: 1440, h: 900 }];
const browser = await chromium.launch();
async function fresh(vp, formStatus = 200) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } }); const page = await ctx.newPage();
  const s = { ctx, page, google: [], ph: [], posts: [], events: [], status: formStatus, errors: [] };
  page.on('pageerror', (e) => s.errors.push(String(e)));
  await ctx.route(/(googletagmanager|google-analytics|analytics\.google|doubleclick)/, (r) => { const u = r.request().url(); s.google.push(u); const m = /[?&]en=([^&]+)/.exec(u) || /en=([a-z_]+)/.exec(r.request().postData() || ''); if (m) s.events.push(decodeURIComponent(m[1])); r.abort(); });
  await ctx.route(/posthog/i, (r) => { s.ph.push(r.request().url()); r.abort(); });
  await ctx.route('**/netlify-forms.html', (r) => { if (r.request().method() === 'POST') { s.posts.push(r.request().postData() || ''); r.fulfill({ status: s.status, body: s.status === 200 ? 'ok' : 'fail' }); } else r.continue(); });
  return s;
}
// Events are asserted from window.dataLayer (the tag script itself is blocked, so no collect hit is ever sent). Test correction 2026-11-25.
const dl = (page) => page.evaluate(() => (window.dataLayer || []).map((a) => Array.from(a)).filter((a) => a[0] === 'event').map((a) => a[1]));
const fillForm = async (page) => { await page.fill('#contact-name', 'Regression Test'); await page.fill('#contact-email', 'regression@example.invalid'); await page.fill('#contact-message', 'automated regression test, mocked backend'); };
const send = (page) => page.getByRole('button', { name: /Send Inquiry|Submitting/ });
// On mobile the footer 'Legal' column is a collapsed accordion; Cookie Settings is inside it (same as production). Expand it first when hidden. (Test correction 2026-11-25: the first draft assumed it was always visible.)
const cookieBtn = (page) => page.locator('footer button:has-text("Cookie Settings")');
const revealCookie = async (page) => { const c = cookieBtn(page); if (!(await c.isVisible())) await page.locator('footer').getByRole('button', { name: /Legal/ }).click(); await c.scrollIntoViewIfNeeded(); return c; };
const opt = async (page, label) => { if (!(await page.locator('#analytics-settings').count())) await (await revealCookie(page)).click(); await page.getByRole('button', { name: label }).click(); };

for (const vp of VIEWPORTS) {
  const s = await fresh(vp); const { page } = s;
  await page.goto(BASE + '/', { waitUntil: 'load' }); await page.waitForTimeout(4000);
  rec(`P-1@${vp.w}`, 'No automatic consent card/dialog after 4s', (await page.locator('.nlds-consent, [role=dialog], [aria-label="Analytics cookies"]').count()) === 0);
  rec(`P-2@${vp.w}`, 'No Google or PostHog request before opt-in', s.google.length === 0 && s.ph.length === 0, `${s.google.length}/${s.ph.length}`);
  rec(`P-3@${vp.w}`, 'No horizontal scroll', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  rec(`P-4@${vp.w}`, 'Cookie Settings button exists once and becomes visible (accordion expanded on mobile)', (await cookieBtn(page).count()) === 1 && (await (await revealCookie(page)).isVisible()));
  await (await revealCookie(page)).click(); rec(`P-5@${vp.w}`, 'Panel opens inline (not fixed/overlay)', await page.locator('#analytics-settings').evaluate((e) => getComputedStyle(e).position !== 'fixed'));
  await page.getByRole('button', { name: 'Decline' }).click(); await page.waitForTimeout(1000); rec(`P-6@${vp.w}`, 'Decline keeps Google requests at zero', s.google.length === 0);
  await page.getByRole('button', { name: 'Accept Analytics' }).click(); await page.waitForTimeout(2500); rec(`P-7@${vp.w}`, 'Accept loads Google tag', s.google.length > 0);
  await page.getByRole('button', { name: 'Decline' }).click(); await page.waitForTimeout(500); rec(`P-8@${vp.w}`, 'Withdraw clears _ga cookies', (await s.ctx.cookies()).filter((c) => c.name.startsWith('_ga')).length === 0);
  rec(`P-9@${vp.w}`, 'No uncaught page errors', s.errors.length === 0, s.errors[0] || '');
  await s.ctx.close();
}
// Form logic and conversion rules (desktop)
{ const s = await fresh(VIEWPORTS[2]); const { page } = s; await page.goto(BASE + '/contact/', { waitUntil: 'load' }); await fillForm(page);
  await send(page).dblclick(); await page.waitForTimeout(1500);
  rec('D-1', 'Double-click sends exactly one POST', s.posts.length === 1, `posts=${s.posts.length}`);
  rec('D-2', 'POST carries submission-id and form-page', s.posts.length >= 1 && /submission-id=[^&]+/.test(s.posts[0]) && /form-page=%2Fcontact/.test(s.posts[0]));
  rec('D-3', 'POST body has no tracking identifiers', s.posts.length >= 1 && !/_ga|gclid|fbclid|utm_|posthog/i.test(s.posts[0]));
  rec('D-5', 'Success view shown and NO Google request when consent not granted (no conversion without consent)', (await page.getByText('Inquiry Received').count()) > 0 && s.google.length === 0, `google=${s.google.length}`);
  await s.ctx.close(); }
{ const s = await fresh(VIEWPORTS[2]); const { page } = s; await page.goto(BASE + '/', { waitUntil: 'load' }); await opt(page, 'Accept Analytics'); await page.waitForTimeout(2000);
  await page.goto(BASE + '/contact/', { waitUntil: 'load' }); await page.waitForTimeout(1500); await fillForm(page); await send(page).click(); await page.waitForTimeout(2500);
  const ev6 = await dl(page); rec('D-6', 'Consented + confirmed success queues exactly one generate_lead', ev6.filter((e) => e === 'generate_lead').length === 1, `events=${ev6.join(',')}`);
  await s.ctx.close(); }
{ const s = await fresh(VIEWPORTS[2], 500); const { page } = s; await page.goto(BASE + '/', { waitUntil: 'load' }); await opt(page, 'Accept Analytics'); await page.waitForTimeout(2000);
  await page.goto(BASE + '/contact/', { waitUntil: 'load' }); await page.waitForTimeout(1500); await fillForm(page); await send(page).click(); await page.waitForTimeout(2000);
  rec('D-4', 'Server error shows role=alert and no success view', (await page.getByRole('alert').count()) > 0 && (await page.getByText('Inquiry Received').count()) === 0);
  const ev7 = await dl(page); rec('D-7', 'Failed submission is NOT a conversion (no generate_lead) while analytics are active', ev7.length > 0 && !ev7.includes('generate_lead'), `events=${ev7.join(',')}`);
  rec('D-8', 'Failed submission queues contact_form_submit_failed', ev7.includes('contact_form_submit_failed'), `events=${ev7.join(',')}`);
  s.status = 200; await send(page).click(); await page.waitForTimeout(2000);
  const ids = s.posts.map((p) => /submission-id=([^&]+)/.exec(p)?.[1]);
  const ev9 = await dl(page); rec('D-9b', 'Successful retry then queues exactly one generate_lead (no duplicate)', ev9.filter((e) => e === 'generate_lead').length === 1, `events=${ev9.join(',')}`);
  rec('D-9', 'Retry after failure reuses the SAME submission-id and then succeeds', s.posts.length === 2 && ids[0] && ids[0] === ids[1] && (await page.getByText('Inquiry Received').count()) > 0, `ids=${ids.join(' | ')}`);
  rec('D-10', 'submission-id is not persisted in browser storage', await page.evaluate(() => !JSON.stringify({ ...localStorage, ...sessionStorage }).match(/[0-9a-f]{8}-[0-9a-f]{4}/)));
  await s.ctx.close(); }
await browser.close(); const f = out.filter((r) => !r.ok).length; console.log(`\n${out.length - f}/${out.length} passed`); process.exit(f ? 1 : 0);
