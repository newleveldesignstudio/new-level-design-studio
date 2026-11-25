import SectionDivider from '@/components/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import SEO from '@/components/SEO';
import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/motion';

// RELEASE STEP: set to the actual production release date (America/New_York) when the revised policy goes live.
const LAST_UPDATED = 'November 7, 2026';

const sections = [
  {
    title: 'Information We Collect',
    body: 'We collect information you provide directly to us, such as your name, email address, phone number, and business details when you fill out our contact form or engage our services. We may also collect information about how you use our website through cookies and analytics tools. When you send an inquiry through the contact form, we also store the page you sent it from and a random reference number that helps us avoid duplicate records; neither is used to track you across sessions.',
  },
  {
    title: 'How We Use Information',
    body: 'We use the information we collect to respond to your inquiries, provide our services, send updates about your project, and improve our offerings. We do not sell or rent your personal information to third parties.',
  },
  {
    title: 'Information Sharing',
    body: 'We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.',
  },
  {
    title: 'Cookies',
    body: 'With your permission, we use Google Analytics to measure which pages are visited. If you accept, Google Analytics sets cookies in your browser, and Google receives page paths together with your IP address and browser and device information. We do not send form details such as names, email addresses, phone numbers or message text. Until you accept, no analytics cookies are set and nothing is sent to Google. Declining, or withdrawing later with Cookie Settings in the footer, stops further collection and removes the analytics cookies from this site; data already sent stays with Google under the retention settings of our Google Analytics property. You can also disable cookies through your browser settings.',
  },
  {
    title: 'Data Security',
    body: 'We implement reasonable security measures to protect your personal information from unauthorized access, alteration, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
  },
  {
    title: 'Your Rights',
    body: 'You have the right to access, correct, or delete your personal information. You may also opt out of receiving communications from us at any time. Contact us to exercise these rights.',
  },
  {
    title: 'Contact',
    body: 'For privacy-related questions or to exercise your rights, contact us at michael@newlvlstudio.com.',
  },
];

export default function Privacy() {
  const contentRef = useScrollReveal<HTMLDivElement>({ y: 30, duration: 0.6, stagger: 0.1, start: 'top 85%', childSelector: '.privacy-section' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <SEO
        title="Privacy Policy | New Level Design Studio"
        description="Privacy policy for New Level Design Studio. Learn how we collect, use, and protect your information."
        canonical="https://newlvlstudio.com/privacy"
      />
      <section style={{ backgroundColor: 'var(--bg-main)', paddingTop: 140, paddingBottom: 100 }}>
        <div className="container-nlds" style={{ maxWidth: 800 }}>
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h1
              className="font-serif"
              style={{ fontSize: '3rem', color: 'var(--charcoal)', lineHeight: 1.1 }}
              variants={shouldReduceMotion ? undefined : fadeUp}
            >
              Privacy Policy
            </motion.h1>
            <motion.p
              className="font-sans mt-4"
              style={{ fontSize: '0.875rem', color: 'var(--muted-text)' }}
              variants={shouldReduceMotion ? undefined : fadeUp}
            >
              Last updated: {LAST_UPDATED}
            </motion.p>
            <motion.div className="mt-12" variants={shouldReduceMotion ? undefined : fadeUp}>
              <SectionDivider />
            </motion.div>
          </motion.div>

          <div ref={contentRef} className="mt-12 flex flex-col" style={{ gap: 48 }}>
            {sections.map((section, i) => (
              <div key={i} id={section.title === 'Cookies' ? 'cookies' : undefined} className="privacy-section">
                <h2
                  className="font-sans font-semibold uppercase"
                  style={{ fontSize: '1rem', letterSpacing: '0.1em', color: 'var(--charcoal)' }}
                >
                  {section.title}
                </h2>
                <p
                  className="font-sans mt-3"
                  style={{ fontSize: '0.875rem', color: 'var(--muted-text)', lineHeight: 1.7 }}
                >
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
