import type { ReactNode } from 'react';

interface CardProps {
  kicker?: string;
  title: string;
  children?: ReactNode;
  footer?: ReactNode;
  /** private = dashed card for work shown on request; highlight = accent outline */
  variant?: 'default' | 'private' | 'highlight';
  /** Heading level, so cards fit the page outline wherever they're used */
  as?: 'h2' | 'h3' | 'h4';
}

export function Card({ kicker, title, children, footer, variant = 'default', as: Heading = 'h3' }: CardProps) {
  const className = ['tk-card', variant !== 'default' && `tk-card--${variant}`].filter(Boolean).join(' ');
  return (
    <article className={className}>
      {kicker && <span className="tk-kicker">{kicker}</span>}
      <Heading className="tk-card__title">{title}</Heading>
      {children && <div className="tk-card__body">{children}</div>}
      {footer && <div className="tk-card__foot">{footer}</div>}
    </article>
  );
}
