import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { mainNav, involvedNav } from '@/mocks/site';
import { CONTACT, ADDRESS_ONE_LINE } from '@/lib/contact';

function Mark() {
  return (
    <span className="relative w-10 h-10 shrink-0 rounded-full border border-accent-300/60 flex items-center justify-center text-accent-300" aria-hidden="true">
      <i className="ri-sun-line text-lg" />
      <span className="absolute inset-[3px] rounded-full border border-accent-300/20" />
    </span>
  );
}

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const overFilm = pathname === '/' && !solid;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkClass = (href: string) =>
    `nav-link whitespace-nowrap cursor-pointer transition-colors ${pathname === href ? 'text-accent-300' : 'text-background-50/90 hover:text-background-50'}`;

  return (
    <header className={`nav fixed top-0 inset-x-0 z-50 ${solid || !overFilm ? 'is-solid' : ''}`}>
      <nav className="flex items-center justify-between gap-4 px-4 md:px-8 h-16 md:h-20 text-background-50" aria-label="Main">
        <Link to="/" className="flex items-center gap-3 cursor-pointer shrink-0" aria-label="Nnaya Divine Reach Services home">
          <Mark />
          <span className="leading-tight">
            <span className="block font-semibold tracking-tight text-[15px]">Nnaya Divine Reach</span>
            <span className="block text-[10px] tracking-[.2em] uppercase text-accent-300 font-label">Services · NDRS</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-6 text-sm">
          {mainNav.map((l) => (
            <li key={l.href}>
              <Link className={linkClass(l.href)} to={l.href}>{l.label}</Link>
            </li>
          ))}
          <li className="relative group">
            <button type="button" className="nav-link whitespace-nowrap cursor-pointer flex items-center gap-1 text-background-50/90 group-hover:text-background-50"
              aria-haspopup="true">
              Get Involved <i className="ri-arrow-down-s-line text-base" />
            </button>
            <div className="absolute right-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
              <ul className="w-[280px] p-2 rounded-2xl border border-background-50/10 bg-background-950/95 backdrop-blur shadow-2xl">
                {involvedNav.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="block rounded-xl px-3 py-2.5 hover:bg-background-50/5 cursor-pointer">
                      <span className="block text-sm font-medium">{l.label}</span>
                      <span className="block text-xs text-foreground-300 mt-0.5">{l.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link to="/donate" className="btn btn-gold !py-2.5 !px-5">Donate <i className="ri-heart-3-line" /></Link>
        </div>

        <button type="button" className="lg:hidden w-11 h-11 flex items-center justify-center cursor-pointer" aria-label="Open menu"
          aria-expanded={open} onClick={() => setOpen(true)}>
          <i className="ri-menu-3-line text-2xl" />
        </button>
      </nav>

      {open && createPortal(
        <div className="m-menu lg:hidden fixed inset-0 z-[70] text-background-50 flex flex-col" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between px-4 h-16 shrink-0">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 cursor-pointer" aria-label="Nnaya Divine Reach Services home">
              <Mark />
              <span className="leading-tight">
                <span className="block font-semibold tracking-tight text-[15px]">Nnaya Divine Reach</span>
                <span className="block text-[10px] tracking-[.2em] uppercase text-accent-300 font-label">Services · NDRS</span>
              </span>
            </Link>
            <button type="button" className="w-11 h-11 rounded-full border border-background-50/15 flex items-center justify-center cursor-pointer" aria-label="Close menu" onClick={() => setOpen(false)}>
              <i className="ri-close-line text-xl" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pt-6 pb-8">
            <p className="text-[10px] tracking-[.25em] uppercase text-accent-300 font-label mb-3">Explore</p>
            <ul className="flex flex-col">
              {[{ label: 'Home', href: '/' }, ...mainNav].map((l, i) => {
                const here = pathname === l.href;
                return (
                  <li key={l.href} className="m-item" style={{ animationDelay: `${60 + i * 45}ms` }}>
                    <Link to={l.href} onClick={() => setOpen(false)} aria-current={here ? 'page' : undefined}
                      className="group flex items-baseline gap-4 py-2.5 cursor-pointer">
                      <span className="font-label text-[11px] text-foreground-400 w-5 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <span className={`font-heading text-[28px] leading-tight tracking-tight ${here ? 'font-serif italic text-accent-300' : 'text-background-50'}`}>{l.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="text-[10px] tracking-[.25em] uppercase text-accent-300 font-label mt-9 mb-3">Get involved</p>
            <ul className="grid gap-2.5">
              {involvedNav.map((l, i) => (
                <li key={l.href} className="m-item" style={{ animationDelay: `${380 + i * 50}ms` }}>
                  <Link to={l.href} onClick={() => setOpen(false)}
                    className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 cursor-pointer ${pathname === l.href ? 'border-accent-300/60 bg-accent-300/10' : 'border-background-50/10 bg-background-50/[.03]'}`}>
                    <i className={`${l.href === '/donate' ? 'ri-heart-3-line' : l.href === '/partner' ? 'ri-shake-hands-line' : 'ri-hand-heart-line'} text-xl text-accent-300`} aria-hidden="true" />
                    <span className="flex-1 min-w-0">
                      <span className="block text-[15px] font-medium">{l.label}</span>
                      <span className="block text-xs text-foreground-400 mt-0.5 leading-snug">{l.text}</span>
                    </span>
                    <i className="ri-arrow-right-up-line text-foreground-400" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-9 pt-6 border-t border-background-50/10 text-sm text-foreground-400 space-y-2">
              {CONTACT.phones.map((ph) => (
                <a key={ph.href} href={ph.href} className="flex items-center gap-2.5 cursor-pointer"><i className="ri-phone-line text-accent-300" aria-hidden="true" />{ph.label}</a>
              ))}
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2.5 cursor-pointer break-all"><i className="ri-mail-line text-accent-300" aria-hidden="true" />{CONTACT.email}</a>
              <p className="flex items-start gap-2.5"><i className="ri-map-pin-line text-accent-300" aria-hidden="true" />{ADDRESS_ONE_LINE}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 px-4 pt-3 pb-[calc(16px+env(safe-area-inset-bottom,0px))] shrink-0 border-t border-background-50/10">
            <Link to="/get-support" onClick={() => setOpen(false)} className="btn btn-ghost justify-center">Get Support</Link>
            <Link to="/donate" onClick={() => setOpen(false)} className="btn btn-gold justify-center">Donate <i className="ri-heart-3-line" /></Link>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
}