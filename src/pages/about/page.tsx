import { Link } from 'react-router-dom';
import PageHero, { PageShell } from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import { values, whoWeServe, PH } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function About() {
  usePageMeta({
    title: 'About Nnaya Divine Reach Services | Brampton',
    description:
      'Learn who Nnaya Divine Reach Services is, the mission, vision and values behind our Brampton programs, and the generations and communities we serve.',
    path: '/about',
    image: 'https://res.cloudinary.com/hxhakwbe/image/upload/c_fill,w_1200,h_630,f_jpg,q_auto/v1793799588/WhatsApp_Image_2026-11-04_at_00.28.52_yyo1sr.jpg',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="About NDRS"
        title={<>A community-centred approach to <em className="accent">care</em>.</>}
        lead="Nnaya Divine Reach Services is a Brampton-based not-for-profit serving children, youth, adults, seniors, families, newcomers and people navigating difficult transitions."
        image={PH.about.src}
        imageAlt={PH.about.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-start">
          <div>
            <p className="eyebrow" data-reveal>Who we are</p>
            <h2 className="h2 mt-3" data-reveal>Compassionate support,<br />practical <em className="accent">opportunity</em>.</h2>
            <div className="prose-ndrs mt-5" data-reveal>
              <p>
                Nnaya Divine Reach Services is a Brampton-based not-for-profit organization serving children, youth, adults,
                seniors, families, newcomers, and people navigating difficult transitions.
              </p>
              <p>
                Our community-centred approach combines compassionate support with learning, empowerment, social connection,
                and practical opportunities. We recognize that a strong community is built when people of every age and
                background can participate, contribute, and be heard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-6" data-reveal>
              <Link to="/programs" className="btn btn-gold">Explore our programs <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
              <Link to="/get-support" className="btn btn-ghost">Get support <i className="ri-customer-service-2-line" aria-hidden="true" /></Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3" data-reveal>
            {[PH.office, PH.hamperPack, PH.donate, PH.officeWide].map((p, i) => (
              <div key={p.src} className={`overflow-hidden rounded-xl border border-background-50/10 ${i === 0 ? 'col-span-2' : ''}`}>
                <img src={p.src} alt={p.alt} width={1200} height={900} loading="lazy" decoding="async"
                  className={`w-full object-cover object-top ${i === 0 ? 'h-[200px]' : 'h-[140px]'}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1fr] gap-10">
          <div>
            <p className="eyebrow" data-reveal>Our story</p>
            <h2 className="h2 mt-3" data-reveal>Created to respond<br />with <em className="accent">action</em>.</h2>
            <div className="prose-ndrs mt-5" data-reveal>
              <p>
                NDRS was created from a commitment to respond to community needs with compassion and action. Our programs
                bring together immediate assistance, personal development, intergenerational relationships, and pathways to
                long-term stability.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card p-6 flex flex-col gap-3 uli-corner" data-reveal>
              <span className="w-10 h-10 rounded-full bg-accent-300/15 text-accent-300 flex items-center justify-center"><i className="ri-compass-3-line text-lg" aria-hidden="true" /></span>
              <h3 className="h3">Mission</h3>
              <p className="text-sm leading-relaxed text-foreground-200">
                To empower youth, seniors, families, newcomers, and individuals through accessible, culturally responsive
                programs that strengthen mental well-being, improve food security, develop life and employment skills,
                support successful transitions, and foster belonging and independence.
              </p>
            </div>
            <div className="card p-6 flex flex-col gap-3 uli-corner" data-reveal>
              <span className="w-10 h-10 rounded-full bg-accent-300/15 text-accent-300 flex items-center justify-center"><i className="ri-eye-line text-lg" aria-hidden="true" /></span>
              <h3 className="h3">Vision</h3>
              <p className="text-sm leading-relaxed text-foreground-200">
                A welcoming and inclusive community where people of every generation have the support, skills, connections,
                and opportunities to live with dignity, reach their potential, and contribute to a stronger shared future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell">
          <div className="max-w-[42rem]">
            <p className="eyebrow" data-reveal>What guides us</p>
            <h2 className="h2 mt-3" data-reveal>Our <em className="accent">values</em>.</h2>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {values.map((v, i) => (
              <li key={v.title} className="tile uli-corner" data-reveal>
                <span className="tile-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
          <div>
            <p className="eyebrow" data-reveal>Who we serve</p>
            <h2 className="h2 mt-3" data-reveal>Every generation,<br />one <em className="accent">community</em>.</h2>
            <p className="text-sm leading-relaxed text-foreground-200 mt-4 max-w-[44ch]" data-reveal>
              Program-specific eligibility and capacity may vary. If you are unsure whether a program is right for you,
              please ask us.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2.5" data-reveal>
            {whoWeServe.map((w) => (
              <li key={w} className="px-4 py-2.5 rounded-full border border-background-50/15 text-sm text-foreground-100">{w}</li>
            ))}
          </ul>
        </div>

      </section>

      <CtaBand
        title={<>Ready to take the next step?</>}
        lead="Explore the programs we offer, or reach out and tell us what support would help."
        primary={{ label: 'Explore Our Programs', href: '/programs', icon: 'ri-grid-line' }}
        secondary={{ label: 'Get Support', href: '/get-support', icon: 'ri-customer-service-2-line' }}
      />
    </PageShell>
  );
}