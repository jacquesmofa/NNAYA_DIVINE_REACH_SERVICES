import { Link } from 'react-router-dom';
import { SITE, contactDetails, quickLinks } from '@/mocks/site';

export default function SiteFooter() {
  return (
    <footer className="relative px-4 md:px-[6vw] pt-16 pb-24 md:pb-10 border-t border-accent-300/20 overflow-hidden" style={{ background: 'oklch(var(--primary-950))' }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-300/60 to-transparent" aria-hidden="true" />
      <div className="max-w-[1240px] mx-auto grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div data-reveal>
          <Link to="/" className="flex items-center gap-3 cursor-pointer" aria-label="Nnaya Divine Reach Services home">
            <span className="w-10 h-10 rounded-full border border-accent-300/60 flex items-center justify-center text-accent-300" aria-hidden="true">
              <i className="ri-sun-line text-lg" />
            </span>
            <span className="leading-tight">
              <span className="block font-semibold tracking-tight text-[15px] text-background-50">Nnaya Divine Reach</span>
              <span className="block text-[10px] tracking-[.2em] uppercase text-accent-300 font-label">Services · NDRS</span>
            </span>
          </Link>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-none mt-6 text-background-50">
            Supporting growth,<br /><em className="accent">inspiring</em> change.
          </h2>
          <p className="mt-4 text-sm text-foreground-300 max-w-[46ch]">
            Nnaya Divine Reach Services empowers youth, seniors, families, newcomers and individuals through accessible, culturally responsive programs in Brampton and surrounding communities.
          </p>
        </div>

        <nav aria-label="Quick links" data-reveal>
          <h4 className="stamp mb-4"><span className="text-accent-300">Explore</span></h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="nav-link cursor-pointer text-foreground-100 hover:text-background-50">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div data-reveal>
          <h4 className="stamp mb-4"><span className="text-accent-300">Contact</span></h4>
          <ul className="flex flex-col gap-3 text-sm text-foreground-200">
            {contactDetails.map((c) => (
              <li key={c.label} className="flex gap-2.5">
                <span className="w-5 h-5 flex items-center justify-center text-accent-300 shrink-0 mt-0.5"><i className={`${c.icon} text-sm`} /></span>
                <span>{c.href ? <a href={c.href} className="hover:text-accent-300 break-words" {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{c.value}</a> : c.value}</span>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="link-arrow mt-5">Contact our team <i className="ri-arrow-right-line" /></Link>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto mt-12 pt-6 border-t border-foreground-50/10 flex flex-col sm:flex-row gap-3 justify-between text-xs text-foreground-300">
        <p>© {new Date().getFullYear()} Nnaya Divine Reach Services. All rights reserved.</p>
        <p className="flex gap-5">
          <Link to="/privacy" className="nav-link cursor-pointer">Privacy</Link>
          <Link to="/accessibility" className="nav-link cursor-pointer">Accessibility</Link>
          <Link to="/contact" className="nav-link cursor-pointer">Contact</Link>
        </p>
      </div>
      <p className="max-w-[1240px] mx-auto mt-4 text-[11px] text-foreground-400">
        Tagline: {SITE.tagline}. Serving {SITE.serviceArea}.
      </p>
    </footer>
  );
}