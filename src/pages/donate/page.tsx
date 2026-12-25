import PageHero, { PageShell } from '@/components/feature/PageHero';
import InquiryForm from '@/components/feature/InquiryForm';
import CtaBand from '@/components/feature/CtaBand';
import { formEndpoints, PH } from '@/mocks/site';
import FoodSecurity from '@/components/feature/FoodSecurity';
import { CONTACT } from '@/lib/contact';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function Donate() {
  usePageMeta({
    title: 'Donate | Nnaya Divine Reach Services',
    description:
      'Support NDRS community meals, youth activities, senior engagement, employment readiness, newcomer support and Igbo cultural heritage programs in Brampton.',
    path: '/donate',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Donate', path: '/donate' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Donate"
        title={<>Every gift can strengthen<br />a neighbour's <em className="accent">pathway</em>.</>}
        lead="A contribution to NDRS can help expand community meals, youth activities, senior engagement, employment readiness, newcomer support, and cultural heritage initiatives."
        image={PH.donate.src}
        imageAlt={PH.donate.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Donate', path: '/donate' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="eyebrow" data-reveal>Give in the way that fits you</p>
            <h2 className="h2 mt-3" data-reveal>Financial, in-kind,<br />or <em className="accent">time</em>.</h2>
            <div className="prose-ndrs mt-4" data-reveal>
              <p>
                Every gift — financial, in-kind, or volunteer time — can strengthen a neighbour's pathway toward stability
                and opportunity.
              </p>
              <p>
                If you would like to direct your support to a particular area, such as community meals, youth programs, or
                Igbo Roots &amp; Generations, tell us in the form and we will follow up.
              </p>
            </div>

            {/* No online payment page yet: gifts are arranged directly with NDRS (PLACEHOLDERS.md). */}
            <div className="mt-7 flex flex-wrap gap-3" data-reveal>
              <a href="#donate" className="btn btn-gold">Tell us how you'd like to give <i className="ri-arrow-right-line" aria-hidden="true" /></a>
              <a href={CONTACT.phones[0].href} className="btn btn-ghost"><i className="ri-phone-line" aria-hidden="true" /> {CONTACT.phones[0].label}</a>
            </div>
            <p className="mt-4 text-sm text-foreground-300" data-reveal>
              Or email <a className="underline hover:text-accent-300 break-all" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('I would like to donate')}`}>{CONTACT.email}</a> and our team will follow up.
            </p>
          </div>

          <div id="donate" data-reveal>
            <InquiryForm
              id="ndrs-donation-form"
              endpoint={formEndpoints.donation}
              subject="New Donation Interest"
              submitLabel="Send donation interest"
              trapName="mobile_alt"
              fields={[
                { kind: 'text', name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
                { kind: 'email', name: 'email', label: 'Email', required: true, placeholder: 'you@example.com' },
                { kind: 'tel', name: 'phone', label: 'Phone', placeholder: 'Optional' },
                { kind: 'select', name: 'donation_type', label: 'Type of support', required: true, options: ['Financial', 'In-kind', 'Volunteer time'] },
                { kind: 'textarea', name: 'message', label: 'Message', placeholder: 'Tell us how you would like to support NDRS' },
              ]}
              notice="Please do not send card numbers, bank details or financial documents through this form."
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: 'ri-restaurant-2-line', title: 'Community meals', text: 'Food drives and hot lunches that relieve immediate hardship.' },
            { icon: 'ri-group-line', title: 'Youth activities', text: 'Recreation, summer camps and leadership development.' },
            { icon: 'ri-leaf-line', title: 'Senior engagement', text: 'Programs that reduce isolation and honour older adults.' },
            { icon: 'ri-briefcase-4-line', title: 'Employment readiness', text: 'Skills, digital literacy and employment connections.' },
            { icon: 'ri-earth-line', title: 'Newcomer support', text: 'General, referral-based settlement information.' },
            { icon: 'ri-quill-pen-line', title: 'Cultural heritage', text: 'Igbo language, stories, music and intergenerational learning.' },
          ].map((c) => (
            <div key={c.title} className="tile" data-reveal>
              <span className="w-10 h-10 rounded-full bg-accent-300/15 text-accent-300 flex items-center justify-center">
                <i className={`${c.icon} text-lg`} aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold">{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <FoodSecurity />

      <CtaBand
        title={<>Prefer to give your time?</>}
        lead="Volunteers support food drives, hot lunches, senior engagement, cultural events and more."
        primary={{ label: 'Volunteer', href: '/volunteer', icon: 'ri-hand-heart-line' }}
        secondary={{ label: 'Partner With Us', href: '/partner', icon: 'ri-shake-hands-line' }}
      />
    </PageShell>
  );
}