import { CONTACT } from '../../../lib/contact';
const html = (s: string) => ({ __html: s });

const generations = [
  { t: 'Ndu Youth Rising', d: 'Children and youth: summer camp, recreation, leadership development and mentorship in a safe, encouraging setting.' },
  { t: 'Nne Circle', d: 'Women: confidence, enterprise and support circles for mothers, daughters and caregivers.' },
  { t: 'Senior Breeze', d: 'Seniors: active aging and belonging, with intergenerational connection at its heart.' },
  { t: 'Obi Wellness', d: 'Mental health: wellness circles, family support and referrals through difficult transitions.' },
  { t: 'Nnabata Welcome', d: 'Newcomers: general, referral-based settlement information and community connection, not legal advice.' },
];

export default function Panels() {
  return (
    <>
      {/* 02 — Manifesto */}
      <section className="panel manifesto" id="belief" aria-label="Our belief">
        <div className="rings" aria-hidden="true" data-parallax="0.55" />
        <span className="panel-accent" aria-hidden="true" data-parallax="0.55" style={{ right: '8vw', top: '12vh' }}>02</span>
        <p className="manifesto-text" data-words>
          A strong community is built when people of every age and background can <em className="accent">participate,</em> contribute, and be <em className="accent">heard.</em>
        </p>
      </section>

      {/* 03 — Support for every generation */}
      <section className="panel" data-side="right" id="generations">
        <img className="panel-bg" data-parallax="0.32" alt="A father and daughter in African print clothing smiling together at home" width={2400} height={1350} loading="lazy" decoding="async"
          src="https://images.pexels.com/photos/6190862/pexels-photo-6190862.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2400&h=1350" />
        <div className="panel-veil" />
        <div className="panel-copy panel-copy--list" data-parallax="-0.08">
          <p className="stamp" data-reveal>03 — Support for every generation</p>
          <h2 data-reveal dangerouslySetInnerHTML={html('Every generation,<br>one <em class="accent">welcome.</em>')} />
          <ul className="rule-list">
            {generations.map((g, i) => (
              <li key={g.t} data-reveal><span className="idx">0{i + 1}</span><h3>{g.t}</h3><p>{g.d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — Food, skills and opportunity */}
      <section className="panel" data-side="left" id="care">
        <img className="panel-bg" data-parallax="0.32" alt="Crates of fresh produce collected for the NDRS food drive" width={2400} height={1350} loading="lazy" decoding="async"
          src="https://res.cloudinary.com/hxhakwbe/image/upload/f_auto,q_auto,c_fill,g_auto,w_2400,h_1350/v1794348731/WhatsApp_Image_2026-11-08_at_19.01.58_2_omap8j.jpg" />
        <div className="panel-veil" />
        <span className="panel-accent" aria-hidden="true" data-parallax="0.55" style={{ right: '8vw', bottom: '10vh' }}>04</span>
        <div className="panel-copy" data-parallax="-0.08">
          <p className="stamp" data-reveal>04 — Food, skills &amp; opportunity</p>
          <h2 data-reveal dangerouslySetInnerHTML={html('Relief today,<br><em class="accent">pathways</em> tomorrow.')} />
          <p className="sub" data-reveal>From the Nri Community Table (our food drive and hot lunches) to the Aka Skills Lab (digital literacy, job search support, and first aid and CPR training), our work responds to the realities people face every day.</p>
          <div className="chip-row" data-reveal>
            <span>Nri Community Table</span><span>Food drive</span><span>Hot lunch</span><span>Aka Skills Lab</span><span>Digital literacy</span><span>Job search</span><span>First aid &amp; CPR</span>
          </div>
        </div>
      </section>

      {/* 05 — Igbo Roots & Generations */}
      <section className="panel" data-side="bottom" id="igbo-roots">
        <img className="panel-bg" data-parallax="0.32" alt="A father and daughter in African print clothing drumming together at home" width={2400} height={1350} loading="lazy" decoding="async"
          src="https://images.pexels.com/photos/6190864/pexels-photo-6190864.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2400&h=1350" />
        <div className="panel-veil" />
        <div className="panel-copy" data-parallax="-0.08">
          <p className="stamp" data-reveal>05 — An NDRS signature initiative · Proposed</p>
          <h2 data-reveal dangerouslySetInnerHTML={html('Igbo Roots &amp;<br><em class="accent">Generations.</em>')} />
          <p className="sub" data-reveal>Preserving Our Heritage, Connecting Generations, Empowering Our Future.</p>
          <div className="pull" data-reveal style={{ textAlign: 'left' }}>
            <p>Our heritage is our foundation. Our generations are our legacy. Our future is our shared responsibility.</p>
          </div>
          <a className="btn btn-accent" href="#contact" data-reveal>Express Interest <i className="ri-arrow-right-line" /></a>
        </div>
      </section>

      {/* 06 — Get involved */}
      <section className="panel" data-side="right" id="involved">
        <img className="panel-bg" data-parallax="0.32" alt="A multigenerational family walking together down a sunlit road" width={2400} height={1350} loading="lazy" decoding="async"
          src="https://images.pexels.com/photos/31660358/pexels-photo-31660358.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=2400&h=1350" />
        <div className="panel-veil" />
        <div className="panel-copy" data-parallax="-0.08">
          <p className="stamp" data-reveal>06 — Get involved</p>
          <h2 data-reveal dangerouslySetInnerHTML={html('Every connection<br><em class="accent">matters.</em>')} />
          <p className="sub" data-reveal>Every Opportunity Counts. Volunteer your time, partner with us, or give — every gift strengthens a neighbour&apos;s pathway toward stability.</p>
          <div className="flex flex-wrap gap-3" data-reveal>
            <a className="btn btn-ghost" href="#contact">Volunteer</a>
            <a className="btn btn-ghost" href="#contact">Partner With Us</a>
            {/* No online donation page yet: the button opens an email to NDRS about giving. */}
            <a className="btn btn-accent" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('I would like to donate')}`} id="donate">Donate <i className="ri-arrow-right-line" /></a>
          </div>
          <p className="text-sm" style={{ color: 'var(--muted)' }} data-reveal>
            To give or ask about donations, call <a className="underline" href={CONTACT.phones[0].href}>{CONTACT.phones[0].label}</a> or email <a className="underline break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}