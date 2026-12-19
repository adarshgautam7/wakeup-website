import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  meta?: ReactNode;
  variant?: 'legal' | 'faq';
}

export function PageHero({
  eyebrow,
  title,
  description,
  meta,
  variant = 'legal',
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className={`hero-inner${variant === 'faq' ? ' faq-hero-inner' : ''}`}>
          <div className="hero-eyebrow">{eyebrow}</div>
          <h1 className="hero-title">{title}</h1>
          <p className="hero-description">{description}</p>
          {meta && <div className="hero-meta">{meta}</div>}
        </div>
      </div>
    </section>
  );
}
