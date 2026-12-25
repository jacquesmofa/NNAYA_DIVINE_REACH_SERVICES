import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { mainNav, involvedNav } from '@/mocks/site';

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

      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col" style={{ background: 'var(--bg)' }} role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between px-4 h-16 border-b border-background-50/10">
            <span className="text-[10px] tracking-[.2em] uppercase text-accent-300 font-label">Menu</span>
            <button type="button" className="w-11 h-11 flex items-center justify-center cursor-pointer" aria-label="Close menu" onClick={() => setOpen(false)}>
              <i className="ri-close-line text-2xl" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="flex flex-col text-xl">
              {[...mainNav, ...involvedNav].map((l) => (
                <li key={l.href} className="border-b border-background-50/10">
                  <Link to={l.href} onClick={() => setOpen(false)} className="block py-4 cursor-pointer">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 p-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))] border-t border-background-50/10">
            <Link to="/get-support" onClick={() => setOpen(false)} className="btn btn-ghost justify-center">Get Support</Link>
            <Link to="/donate" onClick={() => setOpen(false)} className="btn btn-gold justify-center">Donate</Link>
          </div>
        </div>
      )}
    </header>
  );
}