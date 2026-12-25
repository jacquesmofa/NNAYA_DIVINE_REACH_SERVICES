import { Link } from 'react-router-dom';
import Accordion from '@/components/feature/Accordion';
import { faqs } from '@/mocks/site';

export default function Faq() {
  return (
    <section id="faq" className="relative py-20 md:py-28 px-4 md:px-[8vw] overflow-clip" style={{ background: 'var(--bg)' }}>
      <span className="panel-accent numeral -right-6 top-6" aria-hidden="true" data-parallax="0.55">?</span>
      <div className="relative max-w-[1100px] mx-auto grid lg:grid-cols-[1fr_1.6fr] gap-10">
        <div>
          <p className="stamp mb-4" data-reveal>Questions</p>
          <h2 className="h2" data-reveal>Good to <em className="accent">know</em>.</h2>
          <p className="text-sm leading-relaxed text-foreground-200 mt-4 max-w-[34ch]" data-reveal>
            If your question is not answered here, our team is happy to help directly.
          </p>
          <Link to="/contact" className="link-arrow mt-4" data-reveal>Ask us a question <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <div data-reveal>
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}