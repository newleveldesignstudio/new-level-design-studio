#!/usr/bin/env node
// Dependency-free, read-only regression checks. Usage: node static-regression.mjs https://newlvlstudio.com  (or a local preview URL)
const base = (process.argv[2] || 'https://newlvlstudio.com').replace(/\/$/, '');
const REVENUE = ['/services/', '/daytona-beach-website-design/', '/central-florida-website-design/', '/packages/', '/starter-pack/', '/free-local-visibility-check/'];
// Canonical URLs and sitemap <loc> values always name the production host, even when testing a local preview (test correction 2026-11-25).
const CANON = 'https://newlvlstudio.com';
const results = [];
const rec = (id, name, ok, detail = '') => { results.push({ id, name, ok, detail }); };
const get = async (p) => { const r = await fetch(base + p, { redirect: 'manual', headers: { 'User-Agent': 'NLDS-regression/1.0' } }); return { status: r.status, text: await r.text() }; };
const clean = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '');

const home = await get('/');
const jsFiles = [...new Set([...home.text.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]))];
const bundles = await Promise.all(jsFiles.map(async (f) => (await get(f)).text));
const allJs = bundles.join('\n');

rec('PH-1', 'No PostHog string in HTML or any linked JS', !/posthog/i.test(home.text + allJs), `${jsFiles.length} JS files scanned`);
rec('PH-2', 'No PostHog network host in bundles', !/i\.posthog\.com|app\.posthog\.com|us-assets\.i\.posthog/i.test(allJs));
rec('CM-1', 'No automatic consent card in JS (nlds-consent / "Analytics cookies" region)', !/nlds-consent|aria-label":"Analytics cookies|aria-label="Analytics cookies/.test(allJs), 'FAIL on production baseline expected until Batch 1');
rec('CM-2', 'Static HTML contains no consent dialog markup', !/role="(alert)?dialog"|nlds-consent/.test(home.text));
rec('CM-3', 'Cookie Settings control present in footer HTML', /Cookie Settings/.test(home.text));
rec('GA-1', 'GA4 id present in bundle, loaded only via code (not static gtag in HTML)', /G-[A-Z0-9]{8,}/.test(allJs) && !/googletagmanager\.com\/gtag/.test(home.text));
rec('GA-2', 'generate_lead event present exactly once in bundle source', (allJs.match(/generate_lead/g) || []).length === 1, `count=${(allJs.match(/generate_lead/g) || []).length}`);

const form = await get('/netlify-forms.html');
rec('FM-1', 'Netlify form stub declares submission-id and form-page fields', /name="submission-id"/.test(form.text) && /name="form-page"/.test(form.text), 'FAIL on production baseline expected until Batch 1');
// Netlify rewrites the stub on deploy (drops data-netlify attributes, adds method/name), so only the registered form name and fields are testable here.
rec('FM-2', 'Registered Netlify form "contact" with required fields', /name=['"]contact['"]/.test(form.text) && /name="form-name" value="contact"/.test(form.text) && /name="email"/.test(form.text));

const sm = await get('/sitemap.xml');
rec('SM-1', 'Sitemap has no changefreq/priority noise', !/<changefreq>|<priority>/.test(sm.text), 'FAIL on production baseline expected until Batch 1');
rec('SM-2', 'Every revenue URL is in the sitemap', REVENUE.every((p) => sm.text.includes(`<loc>${CANON}${p}</loc>`)));
const rb = await get('/robots.txt');
rec('RB-1', 'robots.txt allows all and does not block revenue paths', /Allow: \//.test(rb.text) && !/Disallow:\s*\/(services|packages|starter-pack|daytona|central)/i.test(rb.text));

const titles = new Map();
for (const p of REVENUE) {
  const r = await get(p);
  const h = r.text;
  const title = (h.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.trim() || '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const h1 = [...clean(h).matchAll(/<h1[\b\s>]/g)].length;
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let ldOk = ld.length > 0; for (const m of ld) { try { JSON.parse(m[1]); } catch { ldOk = false; } }
  titles.set(p, title);
  rec(`SEO-${p}`, `${p} 200, one H1, self canonical, no noindex`, r.status === 200 && h1 === 1 && canon === CANON + p && !/noindex/i.test(h), `status=${r.status} h1=${h1} canon=${canon}`);
  rec(`META-${p}`, `${p} title 20-60 chars, description 70-160 chars`, title.length >= 20 && title.length <= 60 && desc.length >= 70 && desc.length <= 160, `title(${title.length})="${title}" desc(${desc.length})`);
  rec(`LD-${p}`, `${p} JSON-LD present and parses`, ldOk, `${ld.length} blocks`);
}
rec('META-UNIQ', 'Revenue page titles are unique', new Set(titles.values()).size === titles.size);
const homeLinks = new Set([...home.text.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]));
rec('LINK-1', 'All revenue pages linked from the homepage HTML (depth 1)', REVENUE.filter((p) => !homeLinks.has(p) && !homeLinks.has(p.replace(/\/$/, ''))).length === 0, `missing: ${REVENUE.filter((p) => !homeLinks.has(p)).join(', ') || 'none'}`);
const priv = await get('/privacy/');
rec('PV-1', 'Privacy page mentions Cookie Settings and not PostHog', /Cookie Settings/.test(priv.text) && !/posthog/i.test(priv.text));

const w = Math.max(...results.map((r) => r.id.length));
let fail = 0;
for (const r of results) { if (!r.ok) fail++; console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.id.padEnd(w)}  ${r.name}${r.ok ? '' : '  <- ' + r.detail}`); }
console.log(`\n${results.length - fail}/${results.length} passed against ${base}`);
process.exit(fail ? 1 : 0);
