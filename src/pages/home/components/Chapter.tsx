import { Link } from 'react-router-dom';
import useFilmChapter from '@/hooks/useFilmChapter';

import { PH } from '@/mocks/site';

// No NDRS film yet: the opening shows a still photo and its two headlines take turns on a timer. Add an .mp4 address to VIDEO when NDRS has its own footage.
const VIDEO = '';
const COVER = PH.film.src;

/* One film, two beats (14s clip; 3s acts merged so every beat lasts at least 4s):
   0–6s brand + who we serve, 6–14s signature program + get involved. */
export default function Chapter() {
  useFilmChapter();
  return (
    <section className="chapter" id="top" data-video={VIDEO} data-duration="14" data-poster={COVER} data-label="NDRS film">
      <div className="stage">
        <img className="plate" src={COVER} width={1920} height={1080} fetchPriority="high" decoding="async"
          alt={PH.film.alt} />
        <div className="veil" aria-hidden="true" />
        <div className="veil veil-light" aria-hidden="true" />

        <div className="beat" data-from="0" data-to="0.4286" data-pos="left" data-depth="soft" data-tone="light" data-motion="track" id="overview">
          <p className="stamp">01 · Nnaya Divine Reach Services</p>
          <h1 data-split="lines" dangerouslySetInnerHTML={{ __html: 'Empowering people.<br>Strengthening <em class="accent">families</em>.' }} />
          <p className="sub">Dignity, belonging and practical support for every generation in Brampton.</p>
        </div>

        <div className="beat" data-from="0.4286" data-to="1" data-pos="right" data-depth="soft" data-tone="light" data-motion="drift" id="signature">
          <p className="stamp">02 · An NDRS signature initiative</p>
          <h2 data-split="lines" dangerouslySetInnerHTML={{ __html: 'Igbo Roots &amp;<br><em class="accent">Generations</em>.' }} />
          <p className="sub">Preserving our heritage, connecting generations, empowering our future.</p>
          <div className="cta flex flex-wrap gap-3">
            <Link to="/igbo-roots" className="btn btn-gold">Explore Igbo Roots <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
            <Link to="/get-support" className="btn btn-ghost">Get support</Link>
          </div>
        </div>

        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}