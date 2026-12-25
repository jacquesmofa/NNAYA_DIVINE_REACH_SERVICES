import { Link } from 'react-router-dom';
import PageHero, { PageShell } from '@/components/feature/PageHero';
import InquiryForm from '@/components/feature/InquiryForm';
import CtaBand from '@/components/feature/CtaBand';
import { formEndpoints, igboComponents, igboSchedule, PH } from '@/mocks/site';
import { pilotTargets } from '@/mocks/home';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

export default function IgboRoots() {
  usePageMeta({
    title: 'Igbo Roots & Generations | Nnaya Divine Reach',
    description:
      'A proposed intergenerational Igbo cultural heritage initiative in Brampton: storytelling, language, music, food, mentorship and community celebration.',
    path: '/igbo-roots',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Igbo Roots & Generations', path: '/igbo-roots' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="An NDRS signature initiative"
        title={<>Igbo Roots &amp; <em className="accent">Generations</em>.</>}
        lead="Preserving Our Heritage, Connecting Generations, Empowering Our Future."
        image={PH.igbo.src}
        imageAlt={PH.igbo.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Igbo Roots & Generations', path: '/igbo-roots' }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="badge"><i className="ri-flag-line" aria-hidden="true" /> Proposed initiative</span>
          <a href="#interest" className="btn btn-gold">Express interest <i className="ri-arrow-right-line" aria-hidden="true" /></a>
          <Link to="/volunteer" className="btn btn-ghost">Volunteer</Link>
        </div>
      </PageHero>

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-start">
          <div className="prose-ndrs" data-reveal>
            <p>
              At Nnaya Divine Reach Services, we believe that cultural heritage is a living treasure that connects our past,
              strengthens our present, and inspires our future. Our Igbo Roots &amp; Generations Program celebrates the rich
              traditions, language, history, and cultural identity of the Igbo people of Nigeria through meaningful
              intergenerational learning and community engagement.
            </p>
            <p>
              By bringing seniors, parents, youth, and children together, we create opportunities for cultural storytelling,
              language learning, traditional music and dance, culinary heritage, mentorship, leadership development, and
              community celebrations. We honour our elders as custodians of wisdom while empowering younger generations to
              become proud ambassadors of their heritage.
            </p>
            <p>
              Rooted in Igbo traditions and open to the wider community, our program promotes cultural understanding,
              belonging, inclusion, and respect for diversity.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3" data-reveal>
            <div className="col-span-2 overflow-hidden rounded-xl border border-background-50/10">
              <img src={PH.igboA.src} alt={PH.igboA.alt} width={1200} height={800} loading="lazy" decoding="async"
                className="w-full h-[220px] object-cover object-top" />
            </div>
            <div className="overflow-hidden rounded-xl border border-background-50/10">
              <img src={PH.igboB.src} alt={PH.igboB.alt} width={800} height={800} loading="lazy" decoding="async"
                className="w-full h-[150px] object-cover object-top" />
            </div>
            <div className="overflow-hidden rounded-xl border border-background-50/10">
              <img src={PH.igboC.src} alt={PH.igboC.alt} width={800} height={800} loading="lazy" decoding="async"
                className="w-full h-[150px] object-cover object-top" />
            </div>
          </div>
        </div>

        <div className="shell mt-12">
          <blockquote className="max-w-[46rem] border-l border-accent-300/60 pl-5 md:pl-7" data-reveal>
            <p className="font-serif italic font-bold text-2xl md:text-4xl leading-tight text-background-50">
              Our heritage is our foundation. Our generations are our legacy. Our future is our shared responsibility.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="section border-y border-background-50/10" style={{ background: 'var(--surface)' }}>
        <div className="shell grid lg:grid-cols-2 gap-6">
          <div className="card p-6 md:p-8 flex flex-col gap-3 uli-corner" data-reveal>
            <p className="eyebrow">Overview</p>
            <p className="text-sm leading-relaxed text-foreground-200">
              Igbo Roots &amp; Generations is a proposed intergenerational cultural heritage and community connection
              initiative designed to preserve and share the language, traditions, history, values, and creativity of the
              Igbo people of Nigeria. The program offers opportunities for seniors to pass on knowledge while younger
              generations contribute new skills, perspectives, and digital storytelling.
            </p>
          </div>
          <div className="card p-6 md:p-8 flex flex-col gap-3 uli-corner" data-reveal>
            <p className="eyebrow">Program goal</p>
            <p className="text-sm leading-relaxed text-foreground-200">
              To strengthen intergenerational relationships, celebrate Igbo cultural identity, reduce social isolation, and
              foster understanding through shared learning and community participation.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell">
          <div className="max-w-[42rem]">
            <p className="eyebrow" data-reveal>Program components</p>
            <h2 className="h2 mt-3" data-reveal>Nine ways we learn<br /><em className="accent">together</em>.</h2>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {igboComponents.map((c) => (
              <li key={c.n} className="tile uli-corner" data-reveal>
                <span className="tile-num">{c.n}</span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-y border-background-50/10" id="pilot" style={{ background: 'oklch(var(--primary-950))' }}>
        <div className="shell">
          <p className="eyebrow" data-reveal>Proposed pilot targets</p>
          <h2 className="h2 mt-3 max-w-[30ch]" data-reveal>Planning targets,<br />not reported <em className="accent">results</em>.</h2>
          <p className="mt-4 text-sm text-background-50/75 max-w-[62ch]" data-reveal>
            An initial 12-month pilot could aim to engage the participants below. These are planning targets, not reported
            results.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-9">
            {pilotTargets.map((t) => (
              <div key={t.label} data-reveal>
                <p className="font-serif italic font-bold text-5xl md:text-6xl leading-none">
                  {t.figure}<span className="text-[.5em] align-super text-accent-300">+</span>
                </p>
                <p className="text-sm text-background-50/75 mt-3 max-w-[18ch]">{t.label} — target</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid lg:grid-cols-[1fr_1.2fr] gap-8">
            <div data-reveal>
              <p className="eyebrow">Proposed schedule</p>
              <p className="mt-3 text-sm text-background-50/70 max-w-[44ch]">
                Final scheduling depends on resources and partners.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-2.5" data-reveal>
              {igboSchedule.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-background-50/85">
                  <i className="ri-check-line text-accent-300 mt-0.5" aria-hidden="true" /> {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="interest" style={{ background: 'var(--bg)' }}>
        <div className="shell grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
          <div>
            <p className="eyebrow" data-reveal>Express interest</p>
            <h2 className="h2 mt-3" data-reveal>Be part of the<br /><em className="accent">first</em> generation.</h2>
            <p className="text-sm md:text-base leading-relaxed text-foreground-200 mt-4 max-w-[46ch]" data-reveal>
              This program is proposed and being developed. Share your interest and we will be in touch as plans progress.
            </p>
            <div className="flex flex-wrap gap-3 mt-6" data-reveal>
              <Link to="/volunteer" className="btn btn-ghost">Volunteer <i className="ri-hand-heart-line" aria-hidden="true" /></Link>
              <Link to="/partner" className="btn btn-ghost">Partner with us <i className="ri-shake-hands-line" aria-hidden="true" /></Link>
            </div>
          </div>

          <div data-reveal>
            <InquiryForm
              id="ndrs-igbo-form"
              endpoint={formEndpoints.igbo}
              subject="New Igbo Roots Interest"
              submitLabel="Express my interest"
              fields={[
                { kind: 'text', name: 'name', label: 'Full name', required: true, placeholder: 'Your name' },
                { kind: 'email', name: 'email', label: 'Email', required: true, placeholder: 'you@example.com' },
                { kind: 'tel', name: 'phone', label: 'Phone', placeholder: 'Optional' },
                {
                  kind: 'select', name: 'i_am_a', label: 'I am a', required: true,
                  options: ['Elder', 'Parent', 'Youth', 'Community member', 'Organization'],
                },
                { kind: 'textarea', name: 'message', label: 'Message', placeholder: 'Tell us how you would like to be involved' },
              ]}
              trapName="mobile_alt"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Heritage is a living treasure.</>}
        lead="Help us preserve language, stories and traditions for the generations coming next."
        primary={{ label: 'Explore Our Programs', href: '/programs', icon: 'ri-grid-line' }}
        secondary={{ label: 'Donate', href: '/donate', icon: 'ri-heart-3-line' }}
      />
    </PageShell>
  );
}