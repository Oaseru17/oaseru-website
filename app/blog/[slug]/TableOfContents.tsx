'use client';

import { useState, useEffect } from 'react';

interface TocItem {
  id: string;
  label: string;
}

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    function onScroll() {
      const scrollPosition = window.scrollY + 200;
      let newActive = '';

      for (let i = items.length - 1; i >= 0; i--) {
        const el = document.getElementById(items[i].id);
        if (el && scrollPosition >= el.offsetTop) {
          newActive = items[i].id;
          break;
        }
      }

      setActiveId(newActive);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
    }
  }

  return (
    <nav className="hidden md:block absolute top-0 w-[200px] shrink-0 sticky-toc">
      <div className="text-xs font-semibold tracking-[0.1em] uppercase text-[#999] mb-5">
        CONTENTS
      </div>
      <ul className="list-none">
        {items.map((item) => (
          <li key={item.id} className="mb-3">
            <button
              onClick={() => scrollTo(item.id)}
              className={`block text-left text-[0.9rem] leading-[1.5] pl-4 relative transition-colors cursor-pointer w-full bg-transparent border-none ${
                activeId === item.id ? 'text-white' : 'text-white/70 hover:text-[#ff0066]'
              }`}
            >
              {activeId === item.id && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 bg-[#ff0066]" />
              )}
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
