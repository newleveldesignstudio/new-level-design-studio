import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import FinalCTA from '@/components/FinalCTA';
import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { getLenis } from '@/hooks/useLenis';
import SEO, { localBusinessSchema } from '@/components/SEO';
import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/motion';
import { WEBSITE_CARE_INCLUSIONS } from '@/data/serviceTerminology';

const websiteBuildInclusions = [
  'Custom design tailored to your business',
  'Mobile-first, responsive structure',
  'Clear navigation and service pages',
  'Fast load times and clean code',
  'Contact forms and quote requests',
];

const visualContentInclusions = [
  'Branded graphics for web and social',
  'Website visuals and hero imagery',
  'Launch assets and announcement kits',
  'Consistent visual direction',
];

const industries = [
  'Contractors',
  'Restaurants',
  'Salons & Barbers',
  'Real Estate',
  'Fitness',
  'Medical / Wellness',
  'Local Services',
];

export default function Services() {
  const coreRef = useScrollReveal<HTMLDivElement>({ y: 40, duration: 0.7, stagger: 0.15, start: 'top 80%', childSelector: '.service-group' });
  const industriesRef = useScrollReveal<HTMLDivElement>({ y: 30, duration: 0.5, stagger: 0.08, start: 'top 85%', childSelector: '.industry-cell' });
  const whatWorksRef = useScrollReveal<HTMLDivElement>({ y: 30, duration: 0.6, stagger: 0.08, start: 'top 85%', childSelector: '.works-item' });

  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();

  // Scroll to the service-group anchor from nav links like
  // /services#website-care. Delayed slightly so it runs after the global
  // scroll-to-top that fires on route change.
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(el, { offset: -100, immediate: !!shouldReduceMotion });
      } else {
        el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [location.hash, shouldReduceMotion]);

  return (
    <div>
      <SEO
        title="Website Design & Care in Volusia, Flagler & Brevard | NLDS"
        description="Website design, redesign, care, brand direction, and copy & visual support for local businesses across Volusia, Flagler, and Brevard counties."
        canonical="https://newlvlstudio.com/services"
        jsonLd={[
          localBusinessSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            '@id': 'https://newlvlstudio.com/services/#services',
            name: 'Website & Brand Support Services',
            itemListElement: [
              'Website Design',
              'Website Redesign',
              'Website Care',
              'Brand Direction',
              'Website Copy & Visual Support',
            ].map((name, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Service',
                name,
                serviceType: name,
                provider: { '@id': 'https://newlvlstudio.com/#business' },
                areaServed: [
                  'Port Orange',
                  'Daytona Beach',
                  'Ormond Beach',
                  'New Smyrna Beach',
                  'Palm Coast',
                  'Melbourne',
                  'Volusia County',
                  'Flagler County',
                  'Brevard County',
                  'Central Florida',
                ],
              },
            })),
          },
        ]}
      />
      {/* Hero */}
      <section style={{ backgroundColor: 'var(--bg-main)', paddingTop: 140, paddingBottom: 0 }}>
        <motion.div
          className="container-nlds"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p className="eyebrow" variants={shouldReduceMotion ? undefined : fadeUp}>SERVICES</motion.p>
          <motion.h1
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--charcoal)' }}
            variants={shouldReduceMotion ? undefined : fadeUp}
          >
            Website Design, Care, and Brand Support Built to Raise the Standard.
          </motion.h1>
          <motion.div className="mt-20" variants={shouldReduceMotion ? undefined : fadeUp}>
            <SectionDivider />
          </motion.div>
        </motion.div>
      </section>

      {/* Service Groups */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '100px 0' }}>
        <div className="container-nlds">
          <div ref={coreRef} className="flex flex-col" style={{ gap: 64 }}>
            {/* Website Design */}
            <div id="website-design" className="service-group grid grid-cols-1 lg:grid-cols-2 gap-12" style={{ scrollMarginTop: 100 }}>
              <div>
                <p className="eyebrow">WEBSITE DESIGN</p>
                <h2
                  className="font-serif mt-4"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
                >
                  A Clear, Professional Website Built to Explain Your Offer
                </h2>
                <p
                  className="font-sans mt-5"
                  style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 480 }}
                >
                  Built to help visitors understand your business fast, trust what they see, and take the next step without confusion.
                </p>
                <Link to="/contact/" className="btn-primary mt-8 inline-block">
                  Get a Free Website Review
                </Link>
              </div>
              <div
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  border: '1px solid var(--border-color)',
                  padding: 'clamp(28px, 4vw, 40px)',
                }}
              >
                <p
                  className="font-sans uppercase"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--muted-text)' }}
                >
                  What Is Included
                </p>
                <ul className="mt-5 flex flex-col" style={{ gap: 12 }}>
                  {websiteBuildInclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-sans shrink-0" style={{ fontSize: '0.75rem', color: 'var(--silver-grey)', marginTop: 2 }}>
                        —
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.9375rem', color: 'var(--body-text)' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{ width: '100%', height: 1, backgroundColor: 'var(--silver-grey)' }} />

            {/* Website Care */}
            <div id="website-care" className="service-group grid grid-cols-1 lg:grid-cols-2 gap-12" style={{ scrollMarginTop: 100 }}>
              <div>
                <p className="eyebrow">WEBSITE CARE</p>
                <h2
                  className="font-serif mt-4"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
                >
                  Ongoing Support to Keep Your Site Sharp
                </h2>
                <p
                  className="font-sans mt-5"
                  style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 480 }}
                >
                  Keeps your site from feeling abandoned after launch — small updates, link checks, content swaps, and polish handled for you every month.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/website-care/" className="btn-primary">
                    See Website Care Details
                  </Link>
                  <Link to="/contact/?service=website-maintenance" className="btn-secondary">
                    Ask About Website Care
                  </Link>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  border: '1px solid var(--border-color)',
                  padding: 'clamp(28px, 4vw, 40px)',
                }}
              >
                <p
                  className="font-sans uppercase"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--muted-text)' }}
                >
                  What Is Included
                </p>
                <ul className="mt-5 flex flex-col" style={{ gap: 12 }}>
                  {WEBSITE_CARE_INCLUSIONS.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-sans shrink-0" style={{ fontSize: '0.75rem', color: 'var(--silver-grey)', marginTop: 2 }}>
                        —
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.9375rem', color: 'var(--body-text)' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-sans" style={{ fontSize: '0.875rem', color: 'var(--muted-text)' }}>
                    Starting at
                  </span>
                  <span className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--charcoal)' }}>
                    $99/mo
                  </span>
                </div>
              </div>
            </div>

            <div style={{ width: '100%', height: 1, backgroundColor: 'var(--silver-grey)' }} />

            {/* Visual Content */}
            <div id="website-copy-visual-support" className="service-group grid grid-cols-1 lg:grid-cols-2 gap-12" style={{ scrollMarginTop: 100 }}>
              <div>
                <p className="eyebrow">WEBSITE COPY & VISUAL SUPPORT</p>
                <h2
                  className="font-serif mt-4"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
                >
                  Branded Visuals That Keep You Consistent Online
                </h2>
                <p
                  className="font-sans mt-5"
                  style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 480 }}
                >
                  Professional visuals that make your business look consistent across your website, Google profile, and marketing posts — brand-aligned graphics, launch assets, and visual direction built to work alongside your website.
                </p>
                <Link to="/contact/" className="btn-primary mt-8 inline-block">
                  Discuss Website Copy & Visual Support
                </Link>
                <p className="font-sans mt-5" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.5 }}>
                  Need brand assets before a full website?{' '}
                  <Link to="/starter-pack/" style={{ color: 'var(--charcoal)', textDecorationLine: 'underline', textUnderlineOffset: 3 }}>
                    View the $129 Visual Starter Pack →
                  </Link>
                </p>
              </div>
              <div
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  border: '1px solid var(--border-color)',
                  padding: 'clamp(28px, 4vw, 40px)',
                }}
              >
                <p
                  className="font-sans uppercase"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--muted-text)' }}
                >
                  What Is Included
                </p>
                <ul className="mt-5 flex flex-col" style={{ gap: 12 }}>
                  {visualContentInclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-sans shrink-0" style={{ fontSize: '0.75rem', color: 'var(--silver-grey)', marginTop: 2 }}>
                        —
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.9375rem', color: 'var(--body-text)' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">INDUSTRIES WE SERVE</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            Local Businesses Across Volusia, Flagler, and Brevard Counties
          </h2>
          <div ref={industriesRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {industries.map((industry, i) => (
              <div
                key={i}
                className="industry-cell relative flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border-color)',
                  padding: '32px',
                }}
              >
                <span
                  className="font-sans font-semibold uppercase text-center"
                  style={{ fontSize: '0.875rem', letterSpacing: '0.1em', color: 'var(--charcoal)' }}
                >
                  {industry === 'Real Estate' ? (
                    <Link
                      to="/real-estate-web-design/"
                      className="after:absolute after:inset-0 hover:underline underline-offset-4 focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--charcoal)]"
                    >
                      {industry}
                    </Link>
                  ) : (
                    industry
                  )}
                </span>
              </div>
            ))}
          </div>
          <p className="font-sans mt-10" style={{ fontSize: '0.9375rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 620 }}>
            NLDS is based in Port Orange. See how we work with businesses in{' '}
            <Link to="/port-orange-website-design/" style={{ color: 'var(--charcoal)', textDecorationLine: 'underline', textUnderlineOffset: 3 }}>Port Orange</Link>,{' '}
            <Link to="/daytona-beach-website-design/" style={{ color: 'var(--charcoal)', textDecorationLine: 'underline', textUnderlineOffset: 3 }}>Daytona Beach</Link> and{' '}
            <Link to="/volusia-county-website-design/" style={{ color: 'var(--charcoal)', textDecorationLine: 'underline', textUnderlineOffset: 3 }}>across Volusia County</Link>. Contractors can start with{' '}
            <Link to="/contractor-website-design/" style={{ color: 'var(--charcoal)', textDecorationLine: 'underline', textUnderlineOffset: 3 }}>contractor website design</Link>.
          </p>
        </div>
      </section>

      {/* Why NLDS */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">WHY NEW LEVEL DESIGN STUDIO</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--charcoal)', lineHeight: 1.15, maxWidth: 600 }}
          >
            Most local websites look assembled, not directed.
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 560 }}
          >
            Page builders and generic agencies produce sites that technically exist — but feel
            template-like, slow, and forgettable. NLDS builds the full first impression: clear
            offer, stronger visuals, mobile-first layout, local SEO structure, and a contact path
            that makes action obvious.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                label: 'Not a template service',
                desc: 'Every build starts from your business, your services, and your customers — not a pre-built layout with your name swapped in.',
              },
              {
                label: 'Direct, founder-led work',
                desc: 'You work directly with Michael Vail — no handoffs, no junior designers, no agency overhead. One point of contact from strategy to launch.',
              },
              {
                label: 'Built for local business',
                desc: 'NLDS specializes in local service businesses across Volusia, Flagler, and Brevard counties — not SaaS apps, national brands, or mass-market campaigns.',
              },
            ].map((item, i) => (
              <div key={i} style={{ borderTop: '1px solid var(--silver-grey)', paddingTop: 24 }}>
                <h3
                  className="font-sans font-semibold"
                  style={{ fontSize: '1rem', color: 'var(--charcoal)' }}
                >
                  {item.label}
                </h3>
                <p
                  className="font-sans mt-3"
                  style={{ fontSize: '0.9375rem', color: 'var(--muted-text)', lineHeight: 1.6 }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes a Local Business Website Work */}
      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">WHAT MAKES IT WORK</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--charcoal)', lineHeight: 1.15, maxWidth: 600 }}
          >
            What Makes a Local Business Website Work?
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 560 }}
          >
            A website that works for a local business isn't just designed — it's structured around the elements that turn attention into real customer inquiries.
          </p>
          <div ref={whatWorksRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0 mt-12">
            {[
              {
                title: 'Clear First Impression',
                desc: 'Visitors form an opinion in seconds. A strong headline, clean layout, and immediate clarity about what you offer sets the tone before they scroll or compare competitors.',
              },
              {
                title: 'Strong Visual Hierarchy',
                desc: 'Quality images, clear headlines, contrast, and proper spacing guide visitors naturally from arrival to action. Good hierarchy removes confusion and makes the business feel considered.',
              },
              {
                title: 'Trust Signals',
                desc: 'Real project examples, client outcomes, and verifiable proof of work build credibility faster than any claim. Visitors trust what they can see — portfolio work, specific results, and recognizable proof.',
              },
              {
                title: 'Color and Visual Consistency',
                desc: 'Color affects how a business is perceived before a word is read. Colors that support clarity, professionalism, and brand recognition build trust — inconsistency quietly undermines it.',
              },
              {
                title: 'Mobile-First Layout',
                desc: 'Most local customers across Volusia, Flagler, and Brevard counties search on their phones. A poor mobile experience loses the inquiry before it starts.',
              },
              {
                title: 'Conversion Paths',
                desc: 'A website converts when the next step is obvious — one clear call to action, a frictionless contact path, and quote requests or booking forms that are easy to find on any device.',
              },
              {
                title: 'Speed and Performance',
                desc: 'A fast website feels professional and reduces friction for mobile users. Slow load times increase abandonment and signal to visitors that the business isn\'t well-maintained.',
              },
              {
                title: 'Measurable Actions',
                desc: 'Knowing what\'s working matters. Form submissions, phone clicks, quote requests, Google Business Profile visits, and page engagement show whether a website is actually doing its job.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="works-item flex items-start gap-5"
                style={{ borderBottom: '1px solid var(--silver-grey)', padding: '24px 0' }}
              >
                <span
                  className="font-sans shrink-0"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--muted-text)', minWidth: 24 }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-sans font-semibold" style={{ fontSize: '1rem', color: 'var(--charcoal)' }}>
                    {item.title}
                  </h3>
                  <p className="font-sans mt-2" style={{ fontSize: '0.9375rem', color: 'var(--muted-text)', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages link */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '60px 0' }}>
        <div className="container-nlds flex flex-wrap items-center gap-4">
          <Link to="/packages/" className="btn-primary">View Packages</Link>
          <Link to="/contact/" className="btn-secondary">Discuss Your Website</Link>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA
        heading="Not Sure What You Need?"
        body="Tell us about your business and we will point you toward the right place to start."
        buttonText="Discuss Your Website"
      />
    </div>
  );
}
