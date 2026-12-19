import { useEffect, useState, type ReactNode } from 'react';

export interface TocItem {
  id: string;
  label: string;
}

interface LegalLayoutProps {
  toc: TocItem[];
  children: ReactNode;
}

export function LegalLayout({ toc, children }: LegalLayoutProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? '');

  useEffect(() => {
    const sections = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: '-96px 0px -70% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [toc]);

  return (
    <div className="legal-layout">
      <div className="container">
        <div className="legal-grid">
          <aside className="legal-toc" aria-label="On this page">
            <p className="toc-heading">Contents</p>
            <ul className="toc-list">
              {toc.map((item) => (
                <li key={item.id} className="toc-item">
                  <a
                    href={`#${item.id}`}
                    className={activeId === item.id ? 'active' : ''}
                    onClick={() => setActiveId(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <article className="legal-content">{children}</article>
        </div>
      </div>
    </div>
  );
}
