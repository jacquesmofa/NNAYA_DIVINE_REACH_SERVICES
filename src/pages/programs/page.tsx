import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero, { PageShell } from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import { igboFeature, PH, programFilters, programs } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function Programs() {
  const [filter, setFilter] = useState('All');

  usePageMeta({
    title: 'Our Programs | Nnaya Divine Reach Services',
    description:
      'Explore NDRS programs in Brampton: food support and hot lunches, youth camps, mental wellness, employment skills, senior engagement and newcomer support.',
    path: '/programs',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Our Programs', path: '/programs' },
    ]),
  });

  const all = [...programs, igboFeature];
  const visible = filter === 'All' ? all : all.filter((p) => p.audiences.includes(filter));

  return (
    <PageShell>
      <PageHero
        eyebrow="Our programs"
        title={<>Care today, pathways for <em className="accent">tomorrow</em>.</>}
        lead="From food assistance and hot lunches to youth mental wellness, summer camps, employment readiness, senior engagement, newcomer support and cultural heritage, our programs respond to the realities people face every day."
        image={PH.programs.src}
        imageAlt={PH.programs.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Our Programs', path: '/programs' }]}
      >
        <div className="flex flex-wrap gap-3 mt-1">
          <Link to="/get-support" className="btn btn-gold">Ask about a program <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to="/igbo-roots" className="btn btn-ghost">The signature initiative <i className="ri-quill-pen-line" aria-hidden="true" /></Link>
        </div>
      </PageHero>

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter programs by audience">
            {programFilters.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-foreground-200 max-w-[62ch]">
            Program-specific eligibility, fees and availability vary; contact us for current information. Detailed
            descriptions, schedules and capacity are being confirmed and will be published as they are approved.
          </p>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {visible.map((p) => {
              const featured = p.slug === 'igbo-roots';
              return (
                <li key={p.slug} data-reveal
                  className={`relative flex flex-col gap-3 rounded-2xl p-5 border transition-colors ${featured
                    ? 'border-accent-300/50 bg-primary-950/60'
                    : 'border-background-50/10 bg-background-900/40 hover:border-background-50/25'}`}>
                  <span className={`w-11 h-11 rounded-full flex items-center justify-center ${featured ? 'bg-accent-300 text-background-950' : 'bg-accent-300/15 text-accent-300'}`}>
                    <i className={`${p.icon} text-lg`} aria-hidden="true" />
                  </span>
                  {featured && <span className="badge w-fit">Signature initiative · Proposed</span>}
                  <h2 className="h3">{p.title}</h2>
                  <p className="text-sm leading-relaxed text-foreground-200 flex-1">{p.blurb}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {p.audiences.map((a) => (
                      <li key={a} className="text-[11px] px-2 py-1 rounded-full border border-background-50/15 text-foreground-300">{a}</li>
                    ))}
                  </ul>
                  {featured ? (
                    <Link to="/igbo-roots" className="link-arrow">Explore the program <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
                  ) : (
                    <Link to={`/get-support?program=${encodeURIComponent(p.title)}`} className="link-arrow">
                      Inquire <i className="ri-arrow-right-line" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          {visible.length === 0 && (
            <p className="mt-8 text-sm text-foreground-200">No programs match that audience filter yet.</p>
          )}
        </div>
      </section>

      <section className="section border-y border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.3fr] gap-10 items-start">
          <div>
            <p className="eyebrow" data-reveal>Program details</p>
            <h2 className="h2 mt-3" data-reveal>Ask us about<br /><em className="accent">any program</em>.</h2>
            <p className="text-sm leading-relaxed text-foreground-200 mt-4 max-w-[44ch]" data-reveal>
              Each program is described in full once eligibility, capacity and scheduling are confirmed. Until then, our
              team can explain what is currently available and what may be a good fit.
            </p>
            <Link to="/contact" className="link-arrow mt-4" data-reveal>Contact our team <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          </div>

          <ul className="grid sm:grid-cols-2 gap-3">
            {programs.map((p) => (
              <li key={p.slug} className="card p-4 flex flex-col gap-2" data-reveal>
                <h3 className="text-base font-semibold">{p.title}</h3>
                <p className="text-xs leading-relaxed text-foreground-300">{p.blurb}</p>
                <Link to={`/get-support?program=${encodeURIComponent(p.title)}`} className="link-arrow !text-xs mt-auto pt-2">
                  Ask about this program <i className="ri-arrow-right-line" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={<>Not sure where to start?</>}
        lead="Tell us what you are looking for and our team will explain current programs, eligibility, availability and relevant referrals."
        primary={{ label: 'Get Support', href: '/get-support', icon: 'ri-customer-service-2-line' }}
        secondary={{ label: 'Volunteer', href: '/volunteer', icon: 'ri-hand-heart-line' }}
      />
    </PageShell>
  );
}