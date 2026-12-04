// No film yet: the opening shows a still photo (an empty address keeps the video off). Add an .mp4 address here when NDRS has its own footage.
const VIDEO = '';
const COVER = 'https://images.pexels.com/photos/6190863/pexels-photo-6190863.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=1080';

const html = (s: string) => ({ __html: s });

export default function FilmChapter() {
  return (
    <section className="chapter" data-video={VIDEO} data-label="NDRS film" style={{ ['--beat-count' as string]: 5 }}>
      <div className="stage">
        <img className="plate" src={COVER} width={1920} height={1080} fetchPriority="high" decoding="async"
          alt="A family in African print clothing celebrating their heritage together at home" />
        <div className="veil" aria-hidden="true" />
        <div className="beat" data-from="0" data-to=".2857" data-pos="bottom" data-depth="soft" data-tone="light" data-motion="track" id="overview">
          <p className="stamp">01 · Nnaya Divine Reach Services · Brampton</p>
          <h1 data-split="lines" dangerouslySetInnerHTML={html('Empowering People. Strengthening <em class="accent">Families.</em><br>Building Connected Communities.')} />
          <p className="sub">Every person deserves dignity, belonging, practical support, and an opportunity to thrive.</p>
          <div className="cta-row justify-center">
            <a className="btn btn-accent" href="#programs" data-progress=".5714">Explore Our Programs <i className="ri-arrow-right-line" /></a>
            <a className="btn btn-ghost" href="#contact">Get Support</a>
          </div>
        </div>
        <div className="veil veil-light" aria-hidden="true" />
        <div className="beat" data-from=".2857" data-to=".4286" data-pos="left" data-depth="soft" data-tone="light" data-motion="drift" id="heritage">
          <p className="stamp">02 · Cultural belonging</p>
          <h2 data-split="lines" dangerouslySetInnerHTML={html('Heritage is a<br><em class="accent">living</em> treasure.')} />
          <p className="sub">Igbo Roots &amp; Generations connects elders, parents, youth and children through language, story, music and food.</p>
          <ul className="chips" data-side="right">
            <li>Storytelling</li>
            <li>Asụsụ Igbo</li>
            <li>Music &amp; dance</li>
          </ul>
        </div>
        <div className="beat" data-from=".4286" data-to=".5714" data-pos="center" data-depth="soft" data-tone="light" data-motion="rise" id="promise">
          <p className="stamp">03 · Our promise</p>
          <h2 data-split="lines" dangerouslySetInnerHTML={html('Supporting Growth,<br>Inspiring <em class="accent">Change.</em>')} />
        </div>
        <div className="beat" data-from=".5714" data-to=".7857" data-pos="left" data-depth="soft" data-tone="light" data-motion="zoom" id="programs">
          <p className="stamp">04 · Programs &amp; community</p>
          <h2 data-split="lines" dangerouslySetInnerHTML={html('We meet people<br>where they <em class="accent">are.</em>')} />
          <ul className="points">
            <li>Nri Community Table: food drive and hot lunches</li>
            <li>Ndu Youth Rising and Obi Wellness</li>
            <li>Aka Skills Lab: skills, employment, first aid and CPR</li>
            <li>Senior Breeze, Nne Circle and Nnabata Welcome</li>
          </ul>
        </div>
        <div className="beat" data-from=".7857" data-to="1" data-pos="left" data-depth="soft" data-tone="light" data-motion="rise" id="support">
          <p className="stamp">05 · Get support</p>
          <h2 data-split="lines" dangerouslySetInnerHTML={html('Move forward with<br><em class="accent">confidence.</em>')} />
          <p className="sub">Tell us what support you are seeking. We will explain current programs, eligibility, availability and referrals.</p>
          <div className="cta-row">
            <a className="btn btn-accent" href="#contact">Get Support <i className="ri-arrow-right-line" /></a>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span className="mouse" />Scroll to explore</div>
      </div>
    </section>
  );
}