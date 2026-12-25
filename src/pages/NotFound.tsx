import { Link } from 'react-router-dom';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import { quickLinks } from '@/mocks/site';
import { usePageMeta } from '@/lib/seo';

export default function NotFound() {
  usePageMeta({
    title: 'Page Not Found | Nnaya Divine Reach Services',
    description: 'The page you were looking for could not be found. Return to Nnaya Divine Reach Services or browse our programs and support pages.',
    path: '/404',
    noindex: true,
  });

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main" className="relative min-h-[80svh] flex items-center pt-24 pb-16 px-5 overflow-hidden"
        style={{ background: 'var(--bg)' }}>
        <span className="panel-accent numeral -left-4 top-10" aria-hidden="true">404</span>
        <div className="shell relative z-10 flex flex-col items-start gap-5 max-w-[42rem]">
          <p className="eyebrow">Page not found</p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-none">
            This page is not<br /><em className="accent">here</em>.
          </h1>
          <p className="text-sm md:text-base leading-relaxed text-foreground-200 max-w-[48ch]">
            The page you were looking for may have moved. You can return home, explore our programs, or reach out and we will
            point you in the right direction.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/" className="btn btn-gold">Return Home <i className="ri-home-5-line" aria-hidden="true" /></Link>
            <Link to="/programs" className="btn btn-ghost">Our Programs <i className="ri-grid-line" aria-hidden="true" /></Link>
            <Link to="/get-support" className="btn btn-ghost">Get Support <i className="ri-customer-service-2-line" aria-hidden="true" /></Link>
          </div>
          <nav aria-label="Helpful links" className="mt-4">
            <p className="eyebrow mb-2">All pages</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-foreground-200">
              {quickLinks.map((l) => (
                <li key={l.href}><Link to={l.href} className="nav-link cursor-pointer">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}