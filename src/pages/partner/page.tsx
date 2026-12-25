import PageHero, { PageShell } from '@/components/feature/PageHero';
import InquiryForm from '@/components/feature/InquiryForm';
import CtaBand from '@/components/feature/CtaBand';
import { formEndpoints, partnershipOptions, PH } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function Partner() {
  usePageMeta({
    title: 'Partner With NDRS | Nnaya Divine Reach Services',
    description:
      'Partner with Nnaya Divine Reach Services in Brampton: program sponsorship, in-kind donations, employer engagement, training delivery, events and referrals.',
    path: '/partner',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Partner With Us', path: '/partner' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Partner with us"
        title={<>Lasting impact is built<br />through <em className="accent">collaboration</em>.</>}
        lead="NDRS welcomes conversations with schools, businesses, cultural associations, employers, health and social-service providers, faith and community groups, and funders."
        image={PH.partner.src}
        imageAlt={PH.partner.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Partner With Us', path: '/partner' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell">
          <div className="max-w-[46rem]">
            <p className="eyebrow" data-reveal>Ways to partner</p>
            <h2 className="h2 mt-3" data-reveal>Together, we can<br />share <em className="accent">access</em>.</h2>
            <p className="text-sm md:text-base leading-relaxed text-foreground-200 mt-4" data-reveal>
              Together, we can share expertise, improve access to services, and create meaningful opportunities for the
              people we serve.
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {partnershipOptions.map((o) => (
              <li key={o.title} className="tile uli-corner" data-reveal>
                <span className="w-10 h-10 rounded-full bg-accent-300/15 text-accent-300 flex items-center justify-center">
                  <i className={`${o.icon} text-lg`} aria-hidden="true" />
                </span>
                <h3 className="h3">{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-y border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="eyebrow" data-reveal>Start a conversation</p>
            <h2 className="h2 mt-3" data-reveal>Tell us what you<br />would like to <em className="accent">build</em>.</h2>
            <p className="text-sm leading-relaxed text-foreground-200 mt-4 max-w-[44ch]" data-reveal>
              Share a little about your organization and the kind of partnership you have in mind. We will follow up to
              explore what is possible.
            </p>

          </div>

          <div data-reveal>
            <InquiryForm
              id="ndrs-partner-form"
              endpoint={formEndpoints.partnership}
              subject="New Partnership Inquiry"
              submitLabel="Send partnership inquiry"
              trapName="company_alt"
              fields={[
                { kind: 'text', name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
                { kind: 'text', name: 'organization', label: 'Organization', required: true, placeholder: 'Organization name' },
                { kind: 'email', name: 'email', label: 'Email', required: true, placeholder: 'you@organization.ca' },
                { kind: 'tel', name: 'phone', label: 'Phone', placeholder: 'Optional' },
                {
                  kind: 'select', name: 'partnership_option', label: 'Partnership option', required: true,
                  options: partnershipOptions.map((o) => o.title),
                },
                { kind: 'textarea', name: 'message', label: 'Message', required: true, placeholder: 'Tell us about your organization and idea' },
              ]}
            />
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Stronger services, shared expertise.</>}
        lead="Employers, schools, service providers and funders all have a role in building access for the people we serve."
        primary={{ label: 'Explore Our Programs', href: '/programs', icon: 'ri-grid-line' }}
        secondary={{ label: 'Donate', href: '/donate', icon: 'ri-heart-3-line' }}
      />
    </PageShell>
  );
}