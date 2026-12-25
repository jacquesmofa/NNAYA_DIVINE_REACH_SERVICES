import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface CtaLink { label: string; href: string; icon?: string }

interface Props {
  title: ReactNode;
  lead?: string;
  primary: CtaLink;
  secondary?: CtaLink;
}

export default function CtaBand({ title, lead, primary, secondary }: Props) {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden border-t border-background-50/10"
      style={{ background: 'oklch(var(--primary-950))' }} aria-label="Next steps">
      <div className="shell flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
        <div className="max-w-[46rem] flex flex-col gap-3">
          <p className="eyebrow">Next step</p>
          <h2 className="h2">{title}</h2>
          {lead && <p className="text-sm md:text-base leading-relaxed text-background-50/75 max-w-[54ch]">{lead}</p>}
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to={primary.href} className="btn btn-gold">
            {primary.icon && <i className={primary.icon} aria-hidden="true" />} {primary.label}
          </Link>
          {secondary && (
            <Link to={secondary.href} className="btn btn-ghost">
              {secondary.icon && <i className={secondary.icon} aria-hidden="true" />} {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}