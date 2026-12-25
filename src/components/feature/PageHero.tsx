import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import useReveal from '@/hooks/useReveal';

interface Crumb { name: string; path: string }

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      {items.map((c, i) => (
        <span key={c.path} className="flex items-center gap-2">
          {i > 0 && <i className="ri-arrow-right-s-line text-[13px]" aria-hidden="true" />}
          {i === items.length - 1
            ? <span aria-current="page">{c.name}</span>
            : <Link to={c.path}>{c.name}</Link>}
        </span>
      ))}
    </nav>
  );
}

export default function PageHero({ eyebrow, title, lead, image, imageAlt, crumbs, children }: Props) {
  return (
    <section className="page-hero">
      {image && (
        <img className="page-hero-img" src={image} alt={imageAlt || ''} width={1400} height={900}
          fetchPriority="high" decoding="async" />
      )}
      <div className="page-hero-veil" aria-hidden="true" />
      <div className="shell">
        <div className="page-hero-copy">
          <Crumbs items={crumbs} />
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  useReveal();
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <Link to="/get-support" className="md:hidden fixed bottom-5 right-4 z-40 btn btn-gold shadow-lg">
        <i className="ri-customer-service-2-line" aria-hidden="true" /> Get Support
      </Link>
    </>
  );
}