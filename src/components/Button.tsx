import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'sm';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

/** Renders an <a> when given href, otherwise a <button>, with the same look. */
type ButtonProps =
  | (CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>)
  | (CommonProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

const classes = (variant: Variant, size: Size, extra?: string) =>
  ['tk-btn', `tk-btn--${variant}`, size === 'sm' && 'tk-btn--sm', extra].filter(Boolean).join(' ');

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props;
  if (rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes(variant, size, className)} {...anchorProps}>
        {children}
      </a>
    );
  }
  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes(variant, size, className)} {...buttonProps}>
      {children}
    </button>
  );
}
