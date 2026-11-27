import { Link } from 'react-router-dom';
import SEO, { localBusinessSchema, breadcrumbSchema } from '@/components/SEO';
import SectionDivider from '@/components/SectionDivider';
import FinalCTA from '@/components/FinalCTA';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const WHATS_INCLUDED = [
  {
    label: 'Custom realtor website',
    desc: 'Built around you and your brokerage, not a swapped-name template.',
  },
  {
    label: 'Mobile-first design',
    desc: 'Looks and works correctly for clients browsing from a phone at an open house.',
  },
  {
    label: 'Contact forms and lead routing',
    desc: 'Working inquiry forms so leads reach you, not a dead inbox.',
  },
  {
    label: 'Brokerage/compliance placement',
    desc: 'Brokerage name and information placed prominently near your contact details.',
  },
  {
    label: 'Basic SEO setup',
    desc: 'Page titles, meta descriptions, and header tags set correctly at launch.',
  },
  {
    label: 'Listing presentation structure',
    desc: 'The framework your active and upcoming listings are built to sit inside.',
  },
  {
    label: 'Optional listing pages',
    desc: 'Dedicated property pages for individual listings, added as needed.',
  },
  {
    label: 'Future IDX/Stellar MLS planning',
    desc: 'Structure that can support IDX/MLS integration later, once your provider and rules are confirmed.',
  },
];

const WEBSITE_CARE = {
  label: 'Website Care',
  price: '$99/mo',
  note: 'after first 3 months free',
  desc: 'Website Care covers routine support, reasonable small edits, technical checkups, form checks, and simple listing or status updates when reasonable — so the site stays current without you managing it yourself.',
};

const LISTING_ADDONS = [
  {
    label: 'Simple Listing / Status Updates',
    price: '$25–$75',
    note: 'per request',
    desc: 'For clients not on Website Care, smaller updates like changing a listing status, updating a price, swapping a photo, or light edits can be handled as needed.',
  },
  {
    label: 'Premium Listing Page Add-On',
    price: '$250–$500+',
    note: 'per property',
    desc: 'A dedicated property page with photo gallery, details, features/amenities, map/location, listing-specific contact buttons, SEO setup, image optimization, and mobile testing.',
  },
];

const LISTING_VIDEO_ADDONS = [
  {
    name: 'Simple Listing Reel',
    price: '$99–$149',
    desc: '10–20 second vertical reel from client-provided photos',
    featured: false,
  },
  {
    name: 'Premium Listing Reel',
    price: '$199–$299',
    desc: '20–45 second video with music, luxury text overlays, and motion',
    featured: true,
  },
  {
    name: 'Website + Social Add-On',
    price: '$149–$249',
    desc: 'Listing video added to the website and prepared for social channels',
    featured: false,
  },
  {
    name: 'Monthly Video Add-On',
    price: '$199–$399/mo',
    desc: '2–4 short videos per month for listings, open houses, and market updates',
    featured: false,
  },
];

const PACKAGE_OPTIONS = [
  {
    name: 'Agent Website',
    price: '$1,500+',
    bestFor: 'Best for: solo Realtors who need a clean, professional website that makes referrals feel confident.',
    includes: [
      'Mobile-first custom site',
      'About/contact/listing-ready structure',
      'Clear calls to call, email, or request help',
      'Good fit before IDX is needed',
    ],
  },
  {
    name: 'Signature Realtor Website',
    price: '$2,500+',
    bestFor: 'Best for: agents who want stronger branding, better listing presentation, and a more premium first impression.',
    includes: [
      'More custom homepage direction',
      'Featured listings or listing detail presentation',
      'Buyer/seller path clarity',
      'Stronger visual polish for referrals and social traffic',
    ],
  },
  {
    name: 'Team & Market Authority',
    price: '$4,000+',
    bestFor: 'Best for: teams or serious agents who want to build authority around areas, specialties, and long-term lead generation.',
    includes: [
      'Area/community pages',
      'Team or specialty positioning',
      'Listing/lead flow planning',
      'Stronger local SEO foundation',
    ],
  },
];

const UPDATE_FORMAT_ITEMS = [
  'MLS number or property address',
  'Exact change needed',
  'Replacement images or links, if applicable',
  'Whether anything should stay the same',
  'Deadline or urgency, if there is one',
];

const AI_SUPPORT_FAQS = [
  {
    q: 'Do you use AI to build the whole website?',
    a: 'No. The website is still custom planned, designed, and reviewed. AI helps speed up parts of the process and organize information, but final design, structure, and publishing decisions are handled by Michael.',
  },
  {
    q: 'Can AI update my listings?',
    a: 'For custom listing sections, AI can help organize the request if you provide the MLS number or property address, the exact change, and any images. For IDX/MLS-fed listings, some data may be controlled directly by the MLS or IDX provider.',
  },
  {
    q: 'Is AI making live changes automatically?',
    a: 'No. AI works within guardrails — important website changes and client communication are reviewed before publishing, and unclear requests are paused for clarification.',
  },
  {
    q: 'What should I send for listing updates?',
    a: 'The MLS number or property address, the exact change needed, any new images or links, whether anything should stay the same, and the deadline or urgency if there is one.',
  },
  {
    q: 'Can this help with promotion?',
    a: 'Yes. A new listing, open house, price reduction, or neighborhood spotlight can be turned into content ideas for social posts, website updates, or emails — reviewed before anything goes out.',
  },
];

const VELORA_CAPABILITIES = [
  {
    label: 'Market Authority',
    desc: 'Dedicated market experiences and data-backed Miami Market Intelligence designed to build geographic and topical authority.',
  },
  {
    label: 'Property Storytelling',
    desc: 'Cinematic residence experiences built around architecture, lifestyle, location, and editorial presentation.',
  },
  {
    label: 'Seller Marketing',
    desc: 'The Velora Launch demonstrates a complete seller-marketing strategy from positioning and production through launch, amplification, and optimization.',
  },
  {
    label: 'Editorial SEO',
    desc: 'Market-specific Journal content and internal-link architecture designed to support long-term search authority rather than generic city-swapped pages.',
  },
];

const serviceSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://newlvlstudio.com/real-estate-web-design/#service',
  name: 'Real Estate Web Design',
  serviceType: 'Real Estate Web Design',
  description:
    'Custom realtor websites, listing presentation pages, and ongoing website care for busy Florida real estate agents.',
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Real Estate Web Design Pricing',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Agent Website' },
        description: 'Starting price for a solo Realtor website; final scope quoted separately.',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 1500,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Signature Realtor Website' },
        description:
          'Starting price for stronger branding and listing presentation; final scope quoted separately.',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 2500,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Team & Market Authority' },
        description:
          'Starting price for team or market-authority sites with area pages; final scope quoted separately.',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 4000,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Website Care' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 99,
          priceCurrency: 'USD',
          unitText: 'MONTH',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Simple Listing / Status Updates' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Premium Listing Page Add-On' },
        description: 'Starting price for a dedicated listing page; final scope quoted separately.',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 250,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Stellar MLS / IDX Integration' },
      },
    ],
  },
};

export default function RealEstateWebDesign() {
  const includedRef = useScrollReveal<HTMLDivElement>({
    y: 24,
    duration: 0.6,
    stagger: 0.08,
    childSelector: '[data-reveal-item]',
  });
  const pricingRef = useScrollReveal<HTMLDivElement>({
    y: 24,
    duration: 0.6,
    stagger: 0.08,
    childSelector: '[data-reveal-item]',
  });
  const packagesRef = useScrollReveal<HTMLDivElement>({
    y: 24,
    duration: 0.6,
    stagger: 0.08,
    childSelector: '[data-reveal-item]',
  });
  const aiSupportRef = useScrollReveal<HTMLDivElement>({
    y: 24,
    duration: 0.6,
    stagger: 0.08,
    childSelector: '[data-reveal-item]',
  });

  return (
    <div>
      <SEO
        title="Real Estate Web Design for Florida Agents | New Level Design Studio"
        description="Custom realtor websites, listing presentation pages, and ongoing website care for busy Florida real estate agents. Starting at $1,500+."
        canonical="https://newlvlstudio.com/real-estate-web-design"
        jsonLd={[
          localBusinessSchema(),
          serviceSchema,
          breadcrumbSchema([
            { name: 'Home', url: 'https://newlvlstudio.com/' },
            { name: 'Services', url: 'https://newlvlstudio.com/services/' },
            { name: 'Real Estate Websites', url: 'https://newlvlstudio.com/real-estate-web-design/' },
          ]),
        ]}
      />

      {/* Hero */}
      <section style={{ backgroundColor: 'var(--bg-main)', paddingTop: 140, paddingBottom: 100 }}>
        <div className="container-nlds">
          <p className="eyebrow">REAL ESTATE WEB DESIGN</p>
          <h1
            className="font-serif mt-4"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              lineHeight: 1.07,
              letterSpacing: '-0.02em',
              color: 'var(--charcoal)',
              maxWidth: 760,
            }}
          >
            Real Estate Web Design for Busy Florida Agents
          </h1>
          <p
            className="font-sans mt-6"
            style={{ fontSize: '1rem', lineHeight: 1.65, color: 'var(--muted-text)', maxWidth: 600 }}
          >
            A custom realtor website, listing presentation system, and ongoing care built to turn
            visitors into leads while you're focused on clients, showings, and closings.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link to="/contact/?service=realtor-website" className="btn-primary">
              Start a Realtor Website
            </Link>
            <a
              href="#listing-pages"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('listing-pages')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              View Example Listing Pages
            </a>
          </div>
          <p
            className="font-sans mt-6"
            style={{ fontSize: '0.8125rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 600 }}
          >
            Sites from $1,500 · Website Care from $99/mo · Realtor launch promo may include first
            3 months of Website Care on qualifying realtor builds.
          </p>
          <p
            className="font-sans mt-3"
            style={{ fontSize: '0.8125rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 600 }}
          >
            Based in Port Orange, working with agents across Daytona Beach, Ormond Beach, New Smyrna
            Beach, Volusia County, and Central Florida.
          </p>
          <div className="mt-16">
            <SectionDivider />
          </div>
        </div>
      </section>

      {/* Why Agents Need More Than a Basic Profile */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '0 0 100px' }}>
        <div className="container-nlds">
          <p className="eyebrow">MORE THAN A PROFILE</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15, maxWidth: 640 }}
          >
            Why Agents Need More Than a Basic Profile
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 620 }}
          >
            Your brokerage page, Zillow profile, and social links all help people find you — but none
            of them are yours to control. You can't change the layout, choose what's featured, or make
            sure your own listings and story are what a potential client sees first.
          </p>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 620 }}
          >
            A dedicated realtor website gives you one destination you control — your brand, your
            listings, your story, and a direct way for people to reach you.
          </p>
          <Link to="/real-estate-marketing-website/" className="text-link mt-5 inline-block">
            Why Our Realtor Websites Are Different
          </Link>
        </div>
      </section>

      {/* What's Included */}
      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">WHAT'S INCLUDED</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            What's Included
          </h2>
          <div ref={includedRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 mt-12">
            {WHATS_INCLUDED.map((item) => (
              <div
                key={item.label}
                data-reveal-item
                style={{
                  borderTop: '1px solid var(--silver-grey)',
                  padding: '20px 0',
                }}
                className="flex items-start gap-3"
              >
                <span
                  className="font-sans shrink-0"
                  style={{ fontSize: '0.75rem', color: 'var(--silver-grey)', marginTop: 3 }}
                >
                  —
                </span>
                <div>
                  <div className="font-sans font-semibold" style={{ fontSize: '0.9375rem', color: 'var(--charcoal)' }}>
                    {item.label}
                  </div>
                  <div className="font-sans mt-1" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.55 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Realtor Website Packages */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">REALTOR WEBSITE PACKAGES</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            Realtor Website Packages
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 640 }}
          >
            The initial setup includes the core website, mobile-friendly design, main pages, contact
            form, brokerage/compliance placement, basic SEO setup, and the initial listing
            presentation structure. Larger builds — stronger listing presentation, area/community
            pages, or a full team and market-authority site — are scoped and priced separately.
          </p>

          <div ref={packagesRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {PACKAGE_OPTIONS.map((pkg) => (
              <div
                key={pkg.name}
                data-reveal-item
                style={{
                  border: '1px solid var(--border-color)',
                  padding: 'clamp(24px, 3vw, 32px)',
                }}
              >
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <h3 className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--charcoal)' }}>
                    {pkg.name}
                  </h3>
                  <span className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--charcoal)' }}>
                    {pkg.price}
                  </span>
                </div>
                <p className="font-sans mt-3" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.55 }}>
                  {pkg.bestFor}
                </p>
                <ul className="mt-4" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {pkg.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="font-sans shrink-0" style={{ fontSize: '0.75rem', color: 'var(--silver-grey)', marginTop: 4 }}>
                        —
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.875rem', color: 'var(--charcoal)', lineHeight: 1.55 }}>
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/contact/?service=realtor-website" className="btn-primary">
              Ask Which Package Fits
            </Link>
          </div>
        </div>
      </section>

      {/* Website Care */}
      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">WEBSITE CARE</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            Done-For-You Website Care
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 620 }}
          >
            Most agents don't have time to manage a website on top of client calls, showings, and
            closings. Website Care handles the small updates, checks, and maintenance that keep a site
            current — so you're not the one tracking it.
          </p>

          <div
            className="mt-8"
            style={{ border: '1px solid var(--border-color)', padding: 'clamp(24px, 4vw, 32px)', maxWidth: 620 }}
          >
            <div className="flex items-baseline justify-between gap-3 flex-wrap">
              <h3 className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--charcoal)' }}>
                {WEBSITE_CARE.label}
              </h3>
              <span className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--charcoal)' }}>
                {WEBSITE_CARE.price}
              </span>
            </div>
            <p className="font-sans mt-1" style={{ fontSize: '0.75rem', color: 'var(--muted-text)' }}>
              {WEBSITE_CARE.note}
            </p>
            <p className="font-sans mt-3" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.55 }}>
              {WEBSITE_CARE.desc}
            </p>
          </div>

          <Link to="/website-care/" className="text-link mt-6 inline-block">
            Learn more about Website Care
          </Link>
        </div>
      </section>

      {/* Listing Add-Ons */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">LISTING ADD-ONS</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            Listing Add-Ons
          </h2>

          <div ref={pricingRef} className="mt-8 flex flex-col" style={{ gap: 12 }}>
            {LISTING_ADDONS.map((item) => (
              <div
                key={item.label}
                data-reveal-item
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                style={{
                  border: '1px solid var(--border-color)',
                  padding: '20px 24px',
                }}
              >
                <div>
                  <div className="font-sans font-semibold" style={{ fontSize: '0.9375rem', color: 'var(--charcoal)' }}>
                    {item.label}
                  </div>
                  <div className="font-sans mt-1" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.55, maxWidth: 560 }}>
                    {item.desc}
                  </div>
                </div>
                <div style={{ textAlign: 'left', flexShrink: 0 }}>
                  <div className="font-serif" style={{ fontSize: '1.375rem', color: 'var(--charcoal)' }}>
                    {item.price}
                  </div>
                  {item.note && (
                    <p className="font-sans" style={{ fontSize: '0.75rem', color: 'var(--muted-text)' }}>
                      {item.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Listing Presentation Pages */}
      <section id="listing-pages" style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0', scrollMarginTop: 100 }}>
        <div className="container-nlds">
          <p className="eyebrow">LISTING PRESENTATION PAGES</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            Listing Presentation Pages
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 640 }}
          >
            Beyond the core website, NLDS can build dedicated property pages for your active listings
            — photo galleries, map/location sections, features and amenities, listing-specific contact
            buttons, and mobile testing so the page holds up on any device.
          </p>
          <div className="mt-8">
            <a
              href="https://jandehomesfl.com/listings/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              View Example Listing Pages
            </a>
            <p className="font-sans mt-4" style={{ fontSize: '0.8125rem', fontStyle: 'italic', color: 'var(--muted-text)', maxWidth: 560 }}>
              View the live listing presentation system built for Wynne-Iaconis Realty.
            </p>
          </div>
        </div>
      </section>

      {/* Listing Video Sample */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">LISTING VIDEO SAMPLE</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15, maxWidth: 640 }}
          >
            Turn listing visuals into social media-ready videos.
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 620 }}
          >
            When agents have strong listing photos or short clips, NLDS can turn them into
            vertical promo videos with music, text overlays, motion, and branded finishing
            touches.
          </p>

          <figure className="mt-10 mx-auto" style={{ maxWidth: 300 }}>
            <div
              className="aspect-[9/16] w-full overflow-hidden"
              style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--charcoal)' }}
            >
              <video
                controls
                preload="metadata"
                poster="/videos/nlds-listing-video-sample-poster.jpg"
                className="h-full w-full object-cover"
                aria-label="Sample vertical listing video showing text overlays, music, and motion built from property photos and video"
              >
                <source src="/videos/nlds-listing-video-sample.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
            <figcaption
              className="font-sans mt-3 text-center"
              style={{ fontSize: '0.8125rem', color: 'var(--muted-text)' }}
            >
              Sample listing video — plays with sound
            </figcaption>
          </figure>

          <p
            className="font-sans mt-6"
            style={{ fontSize: '0.8125rem', fontStyle: 'italic', color: 'var(--muted-text)', maxWidth: 560 }}
          >
            Sample shown for style only. Final videos are built around each agent's actual
            listing photos, property details, and brand.
          </p>

          <div className="mt-8">
            <Link to="/contact/?service=realtor-website" className="btn-secondary">
              Ask About Listing Videos
            </Link>
          </div>
        </div>
      </section>

      {/* Listing Video Add-Ons */}
      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">LISTING VIDEO ADD-ONS</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15, maxWidth: 640 }}
          >
            Starter pricing for client-provided listing visuals.
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 640 }}
          >
            When agents provide strong listing photos or short clips, NLDS can turn them into
            vertical videos for social media, open houses, listing updates, and website
            promotion.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
            {LISTING_VIDEO_ADDONS.map((item) => (
              <div
                key={item.name}
                style={
                  item.featured
                    ? { backgroundColor: 'var(--charcoal)', padding: 'clamp(24px, 3vw, 32px)' }
                    : { border: '1px solid var(--border-color)', padding: 'clamp(24px, 3vw, 32px)' }
                }
              >
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <h3
                    className="font-serif"
                    style={{ fontSize: '1.25rem', color: item.featured ? 'var(--white)' : 'var(--charcoal)' }}
                  >
                    {item.name}
                  </h3>
                  <span
                    className="font-serif"
                    style={{ fontSize: '1.25rem', color: item.featured ? 'var(--white)' : 'var(--charcoal)' }}
                  >
                    {item.price}
                  </span>
                </div>
                <p
                  className="font-sans mt-3"
                  style={{
                    fontSize: '0.875rem',
                    color: item.featured ? 'var(--silver-grey)' : 'var(--muted-text)',
                    lineHeight: 1.55,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <p
            className="font-sans mt-8"
            style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 640 }}
          >
            Price the result, not the tool. Final price depends on the number of visuals, edits
            requested, turnaround time, and whether the video is used for social only or also
            added to the website.
          </p>
        </div>
      </section>

      {/* IDX / Stellar MLS */}
      <section style={{ backgroundColor: 'var(--bg-soft)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">IDX / STELLAR MLS</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15 }}
          >
            IDX / Stellar MLS
          </h2>
          <div
            className="mt-6"
            style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-main)', padding: 'clamp(24px, 4vw, 32px)', maxWidth: 700 }}
          >
            <p className="font-sans" style={{ fontSize: '0.9375rem', fontStyle: 'italic', color: 'var(--muted-text)', lineHeight: 1.65 }}>
              IDX and Stellar MLS integration usually come with their own vendor cost, setup
              requirements, and MLS/brokerage rules. This is explored later as a separate integration,
              quoted once we know the exact provider/software and your MLS/brokerage requirements.
            </p>
          </div>
        </div>
      </section>

      {/* AI-Assisted Support */}
      <section style={{ backgroundColor: 'var(--bg-main)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow">AI-ASSISTED SUPPORT</p>
          <h2
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--charcoal)', lineHeight: 1.15, maxWidth: 660 }}
          >
            AI-Assisted Support, Still Reviewed by a Human
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 620 }}
          >
            AI helps organize listing updates, support requests, content ideas, and follow-up
            drafts. It does not make unchecked live changes. Important updates are reviewed before
            publishing, and unclear requests are paused for clarification.
          </p>
          <p
            className="font-sans mt-4"
            style={{ fontSize: '0.9375rem', color: 'var(--muted-text)', lineHeight: 1.65, maxWidth: 620 }}
          >
            Website Care clients can send listing updates or support requests by email at any time.
          </p>

          {/* Recommended update format */}
          <div
            className="mt-8"
            style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-soft)', padding: 'clamp(24px, 4vw, 32px)', maxWidth: 620 }}
          >
            <p className="font-sans font-semibold" style={{ fontSize: '0.875rem', color: 'var(--charcoal)' }}>
              Best format for a listing update
            </p>
            <ul className="mt-4" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {UPDATE_FORMAT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-sans shrink-0" style={{ fontSize: '0.75rem', color: 'var(--silver-grey)', marginTop: 4 }}>
                    —
                  </span>
                  <span className="font-sans" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.55 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact FAQ */}
          <div ref={aiSupportRef} className="mt-12 flex flex-col" style={{ gap: 0 }}>
            {AI_SUPPORT_FAQS.map((item) => (
              <div
                key={item.q}
                data-reveal-item
                style={{ borderBottom: '1px solid var(--silver-grey)', padding: '24px 0' }}
              >
                <h3 className="font-sans font-semibold" style={{ fontSize: '0.9375rem', color: 'var(--charcoal)', lineHeight: 1.4 }}>
                  {item.q}
                </h3>
                <p className="font-sans mt-3" style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.6, maxWidth: 600 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof-page CTA */}
      <div style={{ backgroundColor: 'var(--bg-soft)', paddingTop: 48 }}>
        <div className="container-nlds text-center">
          <p
            className="font-sans"
            style={{ fontSize: '0.9375rem', color: 'var(--muted-text)', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}
          >
            See the live realtor website, then review how the build, Website Care, listing support,
            and update process work behind it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <a
              href="https://jandehomesfl.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View Live Realtor Website
            </a>
            <Link to="/proof/" className="btn-secondary">
              See Website Care Process
            </Link>
          </div>
        </div>
      </div>

      {/* Velora Experience — Flagship Concept */}
      <section aria-labelledby="velora-heading" style={{ backgroundColor: 'var(--charcoal)', padding: '100px 0' }}>
        <div className="container-nlds">
          <p className="eyebrow" style={{ color: 'var(--silver-grey)' }}>FLAGSHIP CONCEPT</p>
          <h2
            id="velora-heading"
            className="font-serif mt-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--white)', lineHeight: 1.15, maxWidth: 640 }}
          >
            Velora Experience
          </h2>
          <p
            className="font-sans mt-5"
            style={{ fontSize: '1rem', color: 'var(--silver-grey)', lineHeight: 1.65, maxWidth: 640 }}
          >
            A national luxury real estate platform built to demonstrate what happens when brand,
            property marketing, market intelligence, editorial content, and conversion strategy
            operate as one system.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 mt-12">
            {VELORA_CAPABILITIES.map((item) => (
              <div key={item.label}>
                <div
                  className="font-sans font-semibold"
                  style={{ fontSize: '0.8125rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--white)' }}
                >
                  {item.label}
                </div>
                <p className="font-sans mt-2" style={{ fontSize: '0.9375rem', color: 'var(--silver-grey)', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-12">
            <a
              href="https://veloraexperiencehq.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Explore Velora Experience
            </a>
            <a
              href="https://veloraexperiencehq.com/miami-luxury-real-estate-market-intelligence"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans"
              style={{
                fontSize: '0.875rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--white)',
                padding: '18px 36px',
                border: '1px solid var(--silver-grey)',
                display: 'inline-block',
                textDecoration: 'none',
                lineHeight: 1,
                minHeight: 48,
              }}
            >
              View Miami Market Intelligence
            </a>
          </div>

          <p
            className="font-sans mt-8"
            style={{ fontSize: '0.8125rem', fontStyle: 'italic', color: 'rgba(255, 255, 255, 0.55)', maxWidth: 580, lineHeight: 1.6 }}
          >
            Velora Experience is a fictional flagship concept created by New Level Design Studio to
            demonstrate our real estate web design and marketing capabilities.
          </p>
        </div>
      </section>

      <FinalCTA
        heading="Request a Realtor Website Quote"
        body="Tell us about your brokerage, your listings, and your goals — we'll put together a clear scope and price before anything begins."
        buttonText="Request a Realtor Website Quote"
        buttonTo="/contact/?service=realtor-website"
      />
    </div>
  );
}
