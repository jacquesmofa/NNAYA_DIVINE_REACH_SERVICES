import PageHero, { PageShell } from '@/components/feature/PageHero';
import InquiryForm from '@/components/feature/InquiryForm';
import Accordion from '@/components/feature/Accordion';
import { contactDetails, faqs, formEndpoints, PH } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function Contact() {
  usePageMeta({
    title: 'Contact NDRS | Nnaya Divine Reach Services',
    description:
      'Contact Nnaya Divine Reach Services in Brampton about support, volunteering or partnership. Send a message and our team will be in touch.',
    path: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          name: 'Contact Nnaya Divine Reach Services',
          url: 'https://www.ndrs.ca/contact',
          isPartOf: { '@type': 'WebSite', name: 'Nnaya Divine Reach Services', url: 'https://www.ndrs.ca/' },
        },
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
    },
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={<>We would love to<br />hear from <em className="accent">you</em>.</>}
        lead="Whether you need support, want to volunteer, or are interested in a partnership, please reach out."
        image={PH.field.src}
        imageAlt={PH.field.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="eyebrow" data-reveal>Contact details</p>
            <h2 className="h2 mt-3" data-reveal>Reach the<br /><em className="accent">right</em> team.</h2>

            <ul className="flex flex-col gap-3 mt-6">
              {contactDetails.map((c) => (
                <li key={c.label} className="flex gap-3 items-start" data-reveal>
                  <span className="w-9 h-9 shrink-0 rounded-full bg-accent-300/10 text-accent-300 flex items-center justify-center">
                    <i className={`${c.icon} text-base`} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] tracking-[.18em] uppercase font-label text-foreground-400">{c.label}</span>
                    <span className="block text-sm text-foreground-100 mt-0.5">{c.href ? <a href={c.href} className="hover:text-accent-300 break-words" {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{c.value}</a> : c.value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-background-50/15 bg-background-900/40 p-4 text-sm leading-relaxed text-foreground-200" data-reveal>
              <i className="ri-error-warning-line text-accent-300 mr-2" aria-hidden="true" />
              Please do not submit sensitive medical, immigration, or financial documents through a general website inquiry
              form.
            </div>

            <p className="mt-5 text-xs text-foreground-400 max-w-[46ch]" data-reveal>
              Office address, telephone, email and hours are being confirmed. Once approved they will appear here and in the
              site footer.
            </p>
          </div>

          <div data-reveal>
            <InquiryForm
              id="ndrs-contact-form-page"
              endpoint={formEndpoints.contact}
              subject="New Contact Message"
              submitLabel="Send my message"
              trapName="contact_alt"
              fields={[
                { kind: 'text', name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
                { kind: 'email', name: 'email', label: 'Email', required: true, placeholder: 'you@example.com' },
                { kind: 'tel', name: 'phone', label: 'Phone', placeholder: 'Optional' },
                {
                  kind: 'select', name: 'reason', label: 'Reason for contact', required: true,
                  options: ['Support', 'Volunteer', 'Partnership', 'Media', 'Donation', 'Other'],
                },
                { kind: 'textarea', name: 'message', label: 'Message', required: true, placeholder: 'How can we help?' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
          <div>
            <p className="eyebrow" data-reveal>Frequently asked</p>
            <h2 className="h2 mt-3" data-reveal>Good to <em className="accent">know</em>.</h2>
            <p className="text-sm leading-relaxed text-foreground-200 mt-4 max-w-[40ch]" data-reveal>
              Answers are being confirmed. If your question is urgent, please send us a message and we will respond as soon
              as we can.
            </p>
          </div>
          <div data-reveal>
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}