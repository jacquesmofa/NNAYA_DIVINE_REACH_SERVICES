import PageHero, { PageShell } from '@/components/feature/PageHero';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';
import { CONTACT } from '@/lib/contact';

export default function Accessibility() {
  usePageMeta({
    title: 'Accessibility | Nnaya Divine Reach Services',
    description:
      'How Nnaya Divine Reach Services approaches accessibility on this website, and how to tell us if something is difficult to use.',
    path: '/accessibility',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Accessibility', path: '/accessibility' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Accessibility"
        title={<>Accessibility <em className="accent">statement</em>.</>}
        lead="NDRS wants this website to be usable by everyone, including people using screen readers, keyboard navigation or reduced-motion settings."
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Accessibility', path: '/accessibility' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell legal">
          <p className="text-sm text-foreground-200">
            We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, the standard used in Ontario.
          </p>

          <section>
            <h2>What this website includes</h2>
            <p>
              Semantic page landmarks, a skip link, visible keyboard focus, labelled form fields, descriptive alternative
              text on images, and support for reduced-motion preferences. Body text is set at a comfortable size with
              generous line height.
            </p>
          </section>

          <section>
            <h2>Known limitations</h2>
            <p>
              Some sections use gentle motion for presentation; it is switched off when your device asks for reduced
              motion. Videos in the gallery have no captions yet, as they contain no spoken words that carry information.
            </p>
          </section>

          <section>
            <h2>Tell us about a barrier</h2>
            <p>
              If any part of this website is difficult to use, please let us know through the contact form and describe what
              happened, or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call <a href={CONTACT.phones[0].href}>{CONTACT.phones[0].label}</a>.
              We can also share any information on this website in another format on request.
            </p>
          </section>

        </div>
      </section>
    </PageShell>
  );
}