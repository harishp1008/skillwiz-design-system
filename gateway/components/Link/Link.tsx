import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Link.module.css';

export type LinkKind = 'inline' | 'standalone' | 'back' | 'external';
export type LinkSize = 'sm' | 'md' | 'lg';

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'target' | 'rel' | 'href'> {
  /** Where it goes. A native href, never "#" for an action. */
  href: string;
  /** The label says where it goes: "Back to Live board", "View all results". Never "Click here" or "Back". */
  children: ReactNode;
  /** Inline sits in a sentence; standalone is on its own line; back goes one level up; external leaves SkillWiz and opens a new tab. */
  kind?: LinkKind;
  /** Small, medium (default) or large. Links follow the text around them. Inline links take the sentence's size. */
  size?: LinkSize;
  /** A trailing chevron on a standalone link. */
  chevron?: boolean;
  /** Documentation only: shows a state without a pointer or keyboard. */
  forceState?: 'hover' | 'pressed' | 'focus';
}

/** Text that takes people somewhere: another page, a section, a file or another site. */
export function Link({ href, children, kind = 'standalone', size = 'md', chevron = false, forceState, className, ...rest }: LinkProps) {
  const external = kind === 'external';
  return (
    <a
      {...rest}
      className={`${s.link} ${s[kind]} ${className ?? ''}`}
      href={href}
      data-kind={kind}
      data-size={size}
      data-state={forceState}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      {kind === 'back' ? <span className={s.ico} data-size={size}><Icon name="arrow-left" size="sm" /></span> : null}
      <span className={s.label}>{children}</span>
      {external ? <span className={s.sr}> (opens in new tab)</span> : null}
      {external ? <span className={s.trail}><Icon name="arrow-up-right" size="sm" /></span> : null}
      {kind === 'standalone' && chevron ? <span className={s.trail}><Icon name="chevron-right" size="sm" /></span> : null}
    </a>
  );
}
