'use client';
import { useEffect, useState } from 'react';

export interface NavPart {
  title: string;
  sections: { id: string; label: string }[];
}

/** Contents list with scroll spy: sticky sidebar on desktop, collapsible on mobile. */
export default function PolicyNav({ parts }: { parts: NavPart[] }) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // A section is current while it crosses a thin band just below the header.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-120px 0px -75% 0px' }
    );
    for (const { id } of parts.flatMap((part) => part.sections)) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [parts]);

  const list = (
    <div className="space-y-6">
      {parts.map((part) => (
        <div key={part.title}>
          <p className="px-3 mb-2 text-xs font-bold text-gray-500">{part.title}</p>
          <ul className="space-y-1">
            {part.sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? 'location' : undefined}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active === id ? 'bg-[#0F2441] text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <aside className="hidden md:block w-72 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-gray-200 py-8 pl-3 pr-4">
        <nav aria-label="Policy contents">{list}</nav>
      </aside>

      <div className="md:hidden sticky top-16 z-40 bg-white border-b border-gray-200">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="w-full px-6 py-3 flex items-center justify-between font-bold text-sm text-[#0F2441]"
        >
          Contents
          <i className={`fa-solid ${open ? 'fa-chevron-up' : 'fa-chevron-down'}`} aria-hidden="true"></i>
        </button>
        {open && (
          <nav aria-label="Policy contents" className="px-3 pb-6 max-h-[70vh] overflow-y-auto">
            {list}
          </nav>
        )}
      </div>
    </>
  );
}
