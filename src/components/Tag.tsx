import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  tone?: 'neutral' | 'highlight';
}

/** A tag always says what it is in words, so colour never carries meaning alone. */
export function Tag({ children, tone = 'neutral' }: TagProps) {
  return <span className={tone === 'highlight' ? 'tk-tag tk-tag--highlight' : 'tk-tag'}>{children}</span>;
}
