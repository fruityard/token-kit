import type { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  /** When set, the chip is a toggle button (aria-pressed); otherwise plain text */
  selected?: boolean;
  onToggle?: () => void;
  /** Optional count shown after the label, e.g. cases in a filter */
  count?: number;
}

export function Chip({ children, selected, onToggle, count }: ChipProps) {
  const content = (
    <>
      {children}
      {count !== undefined && <span className="tk-chip__count">{count}</span>}
    </>
  );
  if (onToggle) {
    return (
      <button type="button" className="tk-chip" aria-pressed={!!selected} onClick={onToggle}>
        {content}
      </button>
    );
  }
  return <span className="tk-chip">{content}</span>;
}
