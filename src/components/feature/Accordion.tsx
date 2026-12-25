import { useState } from 'react';

interface Item { q: string; a?: string }

export default function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={item.q} className="card !rounded-xl">
          <button type="button" className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 cursor-pointer"
            aria-expanded={open === i} aria-controls={`faq-panel-${i}`} onClick={() => setOpen(open === i ? null : i)}>
            <span className="font-medium pr-2">{item.q}</span>
            <span className="w-6 h-6 flex items-center justify-center text-accent-300 shrink-0">
              <i className={open === i ? 'ri-subtract-line' : 'ri-add-line'} aria-hidden="true" />
            </span>
          </button>
          <div id={`faq-panel-${i}`} className="grid transition-all duration-300" style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm leading-relaxed text-foreground-300">{item.a}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}