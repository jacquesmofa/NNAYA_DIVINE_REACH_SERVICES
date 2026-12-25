import { Link } from 'react-router-dom';
import { approachSteps } from '@/mocks/home';
import { PH, communityPhotos } from '@/mocks/site';

/* Extra home-page bands: introduction, approach, community photos, impact and news. */

export function IntroBand() {
  return (
    <section className="section" id="who-we-are" style={{ background: 'var(--surface)' }}>
      <div className="shell grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
        <div className="flex flex-col gap-4">
          <p className="eyebrow" data-reveal>02 — Who we are</p>
          <h2 className="h2" data-reveal>Support that meets<br /><em className="accent">real life</em>.</h2>
          <div className="prose-ndrs mt-1" data-reveal>
            <p>
              From food assistance and hot lunches to youth mental wellness, summer camps, employment readiness, senior
              engagement, newcomer support and cultural heritage, our work responds to the realities people face every day.
            </p>
            <p>
              We meet people where they are, listen to their goals, and help them move forward with confidence — with
              dignity, belonging and practical support at the centre of every program.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-3" data-reveal>
            <Link to="/about" className="btn btn-ghost">More about NDRS <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
            <Link to="/get-support" className="btn btn-gold">Get support <i className="ri-customer-service-2-line" aria-hidden="true" /></Link>
          </div>
        </div>

        <figure className="relative" data-reveal>
          <div className="relative overflow-hidden rounded-2xl border border-background-50/10">
            <img src={PH.office.src} alt={PH.office.alt} width={2048} height={1536}
              className="w-full h-[300px] md:h-[460px] object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-background-950/70 via-transparent to-transparent" aria-hidden="true" />
          </div>
          <span className="absolute -left-3 -top-3 w-16 h-16 uli pointer-events-none" aria-hidden="true" />
          <figcaption className="mt-3 text-xs text-foreground-300">
            At the NDRS office, December 2026.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ApproachBand() {
  return (
    <section className="section border-y border-background-50/10" id="approach" style={{ background: 'var(--bg)' }}>
      <div className="shell">
        <div className="max-w-[46rem] flex flex-col gap-4">
          <p className="eyebrow" data-reveal>05 — How we help</p>
          <h2 className="h2" data-reveal>A community-centred<br /><em className="accent">approach</em>.</h2>
          <p className="text-sm md:text-base leading-relaxed text-foreground-200 max-w-[58ch]" data-reveal>
            Our approach combines compassionate support with learning, empowerment, social connection and practical
            opportunities — because a strong community is built when people of every age and background can take part.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mt-9">
          {approachSteps.map((s) => (
            <li key={s.n} className="tile uli-corner" data-reveal>
              <span className="tile-num">{s.n}</span>
              <h3 className="h3">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-3" data-reveal>
          <Link to="/programs" className="btn btn-ghost">Explore our programs <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to="/igbo-roots" className="btn btn-ghost">Igbo Roots &amp; Generations <i className="ri-quill-pen-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function GalleryBand() {
  return (
    <section className="section" style={{ background: 'var(--surface)' }} id="community">
      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="max-w-[40rem] flex flex-col gap-3">
            <p className="eyebrow" data-reveal>07 — From our community</p>
            <h2 className="h2" data-reveal>People, moments,<br /><em className="accent">belonging</em>.</h2>
            <p className="text-sm md:text-base leading-relaxed text-foreground-200 max-w-[56ch]" data-reveal>
              Food drives, hamper days and time together: a glimpse of the people and moments behind NDRS.
            </p>
          </div>
          <Link to="/gallery" className="link-arrow" data-reveal>See the full gallery <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mt-8">
          {communityPhotos.map((p, i) => (
            <li key={p.src} className={`relative overflow-hidden rounded-xl border border-background-50/10 ${i === 0 ? 'col-span-2 lg:col-span-2' : ''}`} data-reveal>
              <img src={p.src} alt={p.alt} width={1200} height={900} loading="lazy" decoding="async"
                className={`w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03] ${i === 0 ? 'h-[220px] md:h-[320px]' : 'h-[150px] md:h-[220px]'}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


const ctaLinks = [
  { label: 'Explore Our Programs', href: '/programs', icon: 'ri-grid-line' },
  { label: 'Get Support', href: '/get-support', icon: 'ri-customer-service-2-line' },
  { label: 'Volunteer', href: '/volunteer', icon: 'ri-hand-heart-line' },
  { label: 'Partner With Us', href: '/partner', icon: 'ri-shake-hands-line' },
  { label: 'Donate', href: '/donate', icon: 'ri-heart-3-line' },
];

export function FinalCta() {
  return (
    <section className="relative py-16 md:py-24 px-5 overflow-hidden border-t border-background-50/10"
      style={{ background: 'oklch(var(--background-900))' }} aria-labelledby="final-cta-heading">
      <div className="shell text-center flex flex-col items-center gap-5">
        <p className="eyebrow" data-reveal>Take the next step</p>
        <h2 id="final-cta-heading" className="h2 max-w-[26ch]" data-reveal>
          Supporting growth,<br /><em className="accent">inspiring</em> change.
        </h2>
        <p className="text-sm md:text-base text-foreground-200 max-w-[54ch]" data-reveal>
          Whether you need support, want to volunteer, or are interested in a partnership, there is a place for you here.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2" data-reveal>
          {ctaLinks.map((l) => (
            <Link key={l.href} to={l.href}
              className={`btn ${l.href === '/donate' ? 'btn-gold' : 'btn-ghost'} !text-sm`}>
              <i className={l.icon} aria-hidden="true" /> {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}