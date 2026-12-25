import { Link } from 'react-router-dom';
import { audiences, programHighlights, igboComponents, pilotTargets, involveOptions } from '@/mocks/home';
import { PH } from '@/mocks/site';

export function Manifesto() {
  return (
    <section className="panel manifesto" id="belief" aria-label="Our belief">
      <span className="panel-accent numeral left-[6vw] top-[8vh]" aria-hidden="true" data-parallax="0.55">01</span>
      <div className="relative z-10 flex flex-col items-center gap-6">
        <p className="stamp" data-reveal>01 — Our belief</p>
        <p className="manifesto-text" data-words>
          We believe every person deserves <em className="accent">dignity</em>, belonging, practical support, and an opportunity to <em className="accent">thrive</em>.
        </p>
      </div>
    </section>
  );
}

export function WhoPanel() {
  return (
    <section className="panel" data-side="left" id="who">
      <img className="panel-bg" width={2400} height={1350} loading="lazy" decoding="async" data-parallax="0.32"
        alt={PH.generations.alt} src={PH.generations.src} />
      <div className="panel-veil" />
      <div className="panel-copy panel-copy--list" data-parallax="-0.08">
        <p className="stamp" data-reveal>03 — Who we serve</p>
        <h2 data-reveal>Support for every<br /><em className="accent">generation</em>.</h2>
        <p className="sub max-w-[52ch]" data-reveal>We meet people where they are, listen to their goals, and help them move forward with confidence. Program-specific eligibility and capacity may vary.</p>
        <ul className="rule-list">
          {audiences.map((a, i) => (
            <li key={a.title} data-reveal>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 mt-1" data-reveal>
          <Link to="/get-support" className="btn btn-gold !py-2.5 !text-sm">Get support <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to="/about" className="btn btn-ghost !py-2.5 !text-sm">Who we serve <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function ProgramsPanel() {
  return (
    <section className="panel" data-side="right" id="programs">
      <img className="panel-bg" width={2400} height={1350} loading="lazy" decoding="async" data-parallax="0.32"
        alt={PH.foodDrive.alt} src={PH.foodDrive.src} />
      <div className="panel-veil" />
      <div className="panel-copy panel-copy--list" data-parallax="-0.08">
        <p className="stamp" data-reveal>04 — Our programs</p>
        <h2 data-reveal>Care today,<br />pathways for <em className="accent">tomorrow</em>.</h2>
        <p className="sub max-w-[54ch]" data-reveal>From food assistance and hot lunches to youth mental wellness, summer camps, employment readiness, senior engagement and newcomer support, our work responds to the realities people face every day.</p>
        <ul className="rule-list">
          {programHighlights.map((p, i) => (
            <li key={p.title} data-reveal>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-xs text-background-50/60" data-reveal>Program-specific eligibility, fees and availability vary; contact us for current information.</p>
        <div className="flex flex-wrap gap-3" data-reveal>
          <Link to="/programs" className="btn btn-gold !py-2.5 !text-sm">View all programs <i className="ri-grid-line" aria-hidden="true" /></Link>
          <Link to="/get-support" className="btn btn-ghost !py-2.5 !text-sm">Ask about a program <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function IgboPanel() {
  return (
    <section className="panel" data-side="bottom" id="igbo-roots">
      <img className="panel-bg" width={2400} height={1350} loading="lazy" decoding="async" data-parallax="0.32"
        alt={PH.heritage.alt} src={PH.heritage.src} />
      <div className="panel-veil" />
      <span className="panel-accent numeral right-[6vw] top-[10vh] hidden md:block" aria-hidden="true" data-parallax="0.55">06</span>
      <div className="panel-copy" data-parallax="-0.08">
        <p className="stamp" data-reveal>06 — Cultural belonging</p>
        <span className="badge" data-reveal><i className="ri-flag-line" aria-hidden="true" /> Proposed initiative</span>
        <h2 data-reveal>Our heritage is<br />our <em className="accent">foundation</em>.</h2>
        <p className="sub" data-reveal>Through storytelling, language, music, food, mentorship and celebration, seniors, parents, youth and children learn together — rooted in Igbo traditions and open to the wider community.</p>
        <ul className="flex flex-wrap justify-center gap-2 max-w-[70ch]" data-reveal>
          {igboComponents.map((c) => (
            <li key={c} className="px-3 py-1.5 rounded-full text-xs md:text-sm border border-accent-300/30 bg-background-950/60 backdrop-blur">{c}</li>
          ))}
        </ul>
        <div className="pull mt-2" data-reveal><p>Our generations are our legacy. Our future is our shared responsibility.</p></div>
        <div className="flex flex-wrap justify-center gap-3 mt-1" data-reveal>
          <Link to="/igbo-roots" className="btn btn-gold !py-2.5 !text-sm">Explore Igbo Roots <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to="/volunteer" className="btn btn-ghost !py-2.5 !text-sm">Volunteer with us <i className="ri-hand-heart-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function PilotBand() {
  return (
    <section className="relative py-20 px-4 md:px-[8vw] border-y border-background-50/10" style={{ background: 'var(--surface)' }} aria-label="Proposed pilot targets">
      <div className="max-w-[1240px] mx-auto">
        <p className="stamp mb-3" data-reveal>Igbo Roots &amp; Generations · Proposed 12-month pilot</p>
        <p className="text-sm text-foreground-200 mb-10 max-w-[60ch]" data-reveal>These are planning targets, not reported results. Final scheduling depends on resources and partners.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {pilotTargets.map((t) => (
            <div key={t.label} data-reveal>
              <p className="font-serif italic font-bold text-5xl md:text-[76px] leading-none tracking-tight">
                {t.figure}<span className="text-[.5em] align-super text-accent-300">+</span>
              </p>
              <p className="text-sm text-foreground-200 mt-3 max-w-[18ch]">{t.label} — target</p>
            </div>
          ))}
        </div>
        <Link to="/igbo-roots" className="link-arrow mt-9" data-reveal>How the pilot is planned <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function InvolvePanel() {
  return (
    <section className="panel" data-side="left" id="involve">
      <img className="panel-bg" width={2400} height={1350} loading="lazy" decoding="async" data-parallax="0.32"
        alt={PH.walking.alt} src={PH.walking.src} />
      <div className="panel-veil" />
      <div className="panel-copy panel-copy--list" data-parallax="-0.08">
        <p className="stamp" data-reveal>08 — Get involved</p>
        <h2 data-reveal>Every connection<br /><em className="accent">matters</em>.</h2>
        <p className="sub max-w-[54ch]" data-reveal>Every opportunity counts. Lend your time, your organization, or your support, and help a neighbour move toward stability and opportunity.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
          {involveOptions.map((o) => (
            <div key={o.title} className="card uli p-5 flex flex-col gap-3" data-reveal>
              <span className="w-11 h-11 rounded-full flex items-center justify-center bg-accent-300/15 text-accent-300"><i className={`${o.icon} text-xl`} aria-hidden="true" /></span>
              <h3 className="text-lg font-semibold">{o.title}</h3>
              <p className="text-sm leading-relaxed text-foreground-200 flex-1">{o.text}</p>
              <Link to={o.href} className={`btn ${o.title === 'Donate' ? 'btn-gold' : 'btn-ghost'} !py-2.5 !text-sm self-start`}>
                {o.cta} <i className="ri-arrow-right-line" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}