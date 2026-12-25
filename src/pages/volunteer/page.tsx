import PageHero, { PageShell } from '@/components/feature/PageHero';
import InquiryForm from '@/components/feature/InquiryForm';
import CtaBand from '@/components/feature/CtaBand';
import { formEndpoints, PH, volunteerAreas } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function Volunteer() {
  usePageMeta({
    title: 'Volunteer With NDRS | Nnaya Divine Reach Services',
    description:
      'Volunteer with Nnaya Divine Reach Services in Brampton. Support food drives, hot lunches, recreation, senior engagement, cultural events and mentoring.',
    path: '/volunteer',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Volunteer', path: '/volunteer' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Volunteer"
        title={<>Your time and talents<br />can make a <em className="accent">difference</em>.</>}
        lead="Volunteers can support food drives, hot lunches, recreation, summer activities, senior engagement, cultural events, mentoring, administration, and outreach."
        image={PH.volunteer.src}
        imageAlt={PH.volunteer.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Volunteer', path: '/volunteer' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="eyebrow" data-reveal>Where you can help</p>
            <h2 className="h2 mt-3" data-reveal>Find a role that<br />fits <em className="accent">you</em>.</h2>
            <div className="prose-ndrs mt-4" data-reveal>
              <p>
                We strive to match opportunities with volunteers' interests and abilities. If you are not sure where you
                would fit, tell us what you enjoy and we will suggest an option.
              </p>
            </div>

            <ul className="flex flex-wrap gap-2.5 mt-6" data-reveal>
              {volunteerAreas.map((area) => (
                <li key={area} className="px-3.5 py-2 rounded-full border border-background-50/15 text-sm text-foreground-100">{area}</li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-background-50/15 bg-background-900/40 p-4 text-sm leading-relaxed text-foreground-200" data-reveal>
              <i className="ri-shield-check-line text-accent-300 mr-2" aria-hidden="true" />
              Roles involving children or vulnerable people may require screening, orientation, and appropriate supervision.
            </div>
          </div>

          <div data-reveal>
            <InquiryForm
              id="ndrs-volunteer-form"
              endpoint={formEndpoints.volunteer}
              subject="New Volunteer Application"
              submitLabel="Submit my application"
              trapName="phone_alt"
              fields={[
                { kind: 'text', name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
                { kind: 'email', name: 'email', label: 'Email', required: true, placeholder: 'you@example.com' },
                { kind: 'tel', name: 'phone', label: 'Phone', required: true, placeholder: 'Your phone number' },
                { kind: 'checkboxes', name: 'areas_of_interest', label: 'Areas of interest', required: true, options: volunteerAreas },
                {
                  kind: 'select', name: 'availability', label: 'Availability', required: true,
                  options: ['Weekdays', 'Evenings', 'Weekends', 'Flexible'],
                },
                { kind: 'textarea', name: 'message', label: 'Message', placeholder: 'Tell us about your interests and experience' },
              ]}
            />
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Volunteering grows both ways.</>}
        lead="Bring a friend, a colleague or a team. We will find a meaningful way for you to contribute."
        primary={{ label: 'Partner With Us', href: '/partner', icon: 'ri-shake-hands-line' }}
        secondary={{ label: 'Explore Our Programs', href: '/programs', icon: 'ri-grid-line' }}
      />
    </PageShell>
  );
}