import { useSearchParams } from 'react-router-dom';
import PageHero, { PageShell } from '@/components/feature/PageHero';
import InquiryForm from '@/components/feature/InquiryForm';
import { faqs, formEndpoints, PH, programs } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';
import Accordion from '@/components/feature/Accordion';

export default function GetSupport() {
  const [params] = useSearchParams();
  const selected = params.get('program') || '';
  const programOptions = ['Not sure yet', ...programs.map((p) => p.title), 'Igbo Roots & Generations'];

  usePageMeta({
    title: 'Get Support in Brampton | Nnaya Divine Reach',
    description:
      'Looking for a program, community connection or practical assistance in Brampton? Tell NDRS what support you need and our team will explain next steps.',
    path: '/get-support',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Get Support', path: '/get-support' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Get support"
        title={<>You do not have to<br /><em className="accent">navigate</em> alone.</>}
        lead="Looking for a program, community connection, or practical assistance? NDRS welcomes inquiries from individuals and families. Tell us what support you are seeking, and our team will explain current programs, eligibility, availability, and relevant referrals."
        image={PH.support.src}
        imageAlt={PH.support.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Get Support', path: '/get-support' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="eyebrow" data-reveal>Start with a conversation</p>
            <h2 className="h2 mt-3" data-reveal>Tell us what<br />would <em className="accent">help</em>.</h2>
            <div className="prose-ndrs mt-4" data-reveal>
              <p>
                Whether you are a young person looking for a place to belong, a senior seeking connection, a parent
                navigating a difficult season, or a newcomer trying to understand what is available, we will listen and
                point you toward the right next step.
              </p>
            </div>

            <ul className="flex flex-col gap-3 mt-6">
              {[
                { icon: 'ri-chat-3-line', title: 'Tell us about your situation', text: 'Share as much or as little as you are comfortable with.' },
                { icon: 'ri-search-eye-line', title: 'We explain what is available', text: 'Current programs, eligibility, availability and relevant referrals.' },
                { icon: 'ri-route-line', title: 'We agree on a next step', text: 'A program, a conversation, or a referral to someone who can help.' },
              ].map((s) => (
                <li key={s.title} className="flex gap-3" data-reveal>
                  <span className="w-9 h-9 shrink-0 rounded-full bg-accent-300/15 text-accent-300 flex items-center justify-center">
                    <i className={`${s.icon} text-base`} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{s.title}</span>
                    <span className="block text-sm text-foreground-300 mt-0.5">{s.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-secondary-400/40 bg-secondary-950/20 p-4 text-sm leading-relaxed text-foreground-200" data-reveal>
              <i className="ri-error-warning-line text-accent-300 mr-2" aria-hidden="true" />
              Please do not submit sensitive medical, immigration, or financial documents through a general website inquiry
              form.
            </div>
          </div>

          <div data-reveal>
            <InquiryForm
              id="ndrs-support-form"
              endpoint={formEndpoints.support}
              subject="New Support Inquiry"
              submitLabel="Send my request"
              trapName="contact_alt"
              fields={[
                { kind: 'text', name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
                {
                  kind: 'select', name: 'preferred_contact_method', label: 'Preferred contact method', required: true,
                  options: ['Email', 'Phone'],
                },
                { kind: 'email', name: 'email', label: 'Email', required: true, placeholder: 'you@example.com' },
                { kind: 'tel', name: 'phone', label: 'Phone', placeholder: 'Optional' },
                {
                  kind: 'select', name: 'program_of_interest', label: 'Program of interest', required: true,
                  options: programOptions, defaultValue: programOptions.includes(selected) ? selected : '',
                },
                {
                  kind: 'text', name: 'accommodations', label: 'Accessibility or language accommodations',
                  placeholder: 'Optional — tell us what would help you take part',
                },
                { kind: 'textarea', name: 'message', label: 'Message', required: true, placeholder: 'Tell us what support you are looking for' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
          <div>
            <p className="eyebrow" data-reveal>Common questions</p>
            <h2 className="h2 mt-3" data-reveal>Before you <em className="accent">write</em>.</h2>
            <p className="text-sm leading-relaxed text-foreground-200 mt-4 max-w-[40ch]" data-reveal>
              Answers to these questions are being confirmed by our team. In the meantime, please ask us directly.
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