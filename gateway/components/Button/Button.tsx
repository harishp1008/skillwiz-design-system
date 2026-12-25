import { forwardRef, useCallback, useId, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react';
import styles from './Button.module.css';
import { useButtonPhase } from './useButtonPhase';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIconPosition = 'leading' | 'trailing';

interface ButtonBaseProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClick' | 'aria-label' | 'aria-busy' | 'aria-disabled' | 'aria-expanded' | 'aria-haspopup'> {
  /** Choose by importance, not looks. Start with Secondary; Primary is the one action that moves the user forward. */
  variant?: ButtonVariant;
  /** Medium is the default. Change size for the context, never for emphasis. */
  size?: ButtonSize;
  /** A decorative icon (an inline SVG using currentColor). The label carries the meaning. At most one icon per side. */
  icon?: ReactNode;
  /** Leading names the object. Trailing says what happens next: a chevron opens a menu, an arrow goes to a page. */
  iconPosition?: ButtonIconPosition;
  /** A second icon on the trailing side, for a button that has both (the anatomy figure). One icon per side at most. */
  trailingIcon?: ReactNode;
  /** Sets aria-busy and blocks clicks. The spinner takes the icon's place, or the label's when there is no icon. The width does not change. */
  loading?: boolean;
  /** Set to true when the task succeeds, together with loading={false}. A tick draws, holds, then the label returns. Never for a failure. */
  done?: boolean;
  /** Why the action is unavailable. Sets aria-disabled (never the disabled attribute), a tooltip and a description. */
  disabledReason?: string | null;
  /** Unavailable with no reason given. Prefer disabledReason. */
  disabled?: boolean;
  /** Only in narrow panels, on mobile and in single-action forms. */
  fullWidth?: boolean;
  /** Menu button: sets aria-haspopup="menu". Pair with a trailing chevron-down icon. */
  menu?: boolean;
  /** Menu button state. The chevron flips while open. */
  expanded?: boolean;
  /** Documentation only: shows a state without a pointer or keyboard. */
  forceState?: 'hover' | 'pressed' | 'focus' | 'done';
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  /** Link renders an anchor. Actions render a button. */
  href?: string;
  target?: string;
  rel?: string;
}

export interface ButtonTextProps extends ButtonBaseProps {
  /** A plain verb, sentence case: one word where possible, two at most. No counts or destinations. */
  label: string;
  iconOnly?: false;
  ariaLabel?: undefined;
}

export interface ButtonIconOnlyProps extends ButtonBaseProps {
  /** Icon-only needs a well-known icon, an accessible name and a matching tooltip. */
  iconOnly: true;
  icon: ReactNode;
  ariaLabel: string;
  label?: undefined;
}

export type ButtonProps = ButtonTextProps | ButtonIconOnlyProps;

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(props, ref) {
  const {
    variant = 'secondary',
    size = 'md',
    label,
    icon,
    iconPosition = 'leading',
    trailingIcon,
    iconOnly = false,
    ariaLabel,
    loading = false,
    done = false,
    disabledReason = null,
    disabled = false,
    fullWidth = false,
    menu = false,
    expanded,
    forceState,
    onClick,
    type = 'button',
    href,
    target,
    rel,
    className,
    title,
    ...rest
  } = props;

  const reasonId = useId();
  const element = useRef<HTMLElement | null>(null);
  const setRef = useCallback(
    (node: HTMLElement | null) => {
      element.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  const livePhase = useButtonPhase(element, loading, done);
  const phase = forceState === 'done' ? 'done' : livePhase;
  // The status layer mounts the first time it is needed, so ordinary buttons carry no extra elements.
  const [hasStatus, setHasStatus] = useState(loading || done || forceState === 'done');
  if (!hasStatus && (loading || done || forceState === 'done')) setHasStatus(true);

  const busy = loading || phase === 'busy';
  const unavailable = Boolean(disabledReason) || disabled;
  const blocked = unavailable || busy;
  const trailingOnly = Boolean(icon) && iconPosition === 'trailing' && !iconOnly && !trailingIcon;
  const leadingIcon = iconPosition === 'leading' || trailingIcon ? icon : null;
  const trailingNodeIcon = trailingIcon ?? (trailingOnly ? icon : null);
  const trailing = Boolean(trailingNodeIcon) && !iconOnly;
  const leading = Boolean(leadingIcon) && !iconOnly;
  const status = hasStatus ? (
    <span className={styles.status} aria-hidden="true">
      <span className={styles.spinner} />
      <svg className={styles.tick} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength="1" d="M4 12l5 5L20 6" />
      </svg>
    </span>
  ) : null;
  const wrap = (node: ReactNode, slot: 'leading' | 'trailing' | 'only', withStatus: boolean) => (
    <span className={styles.icon} data-slot={slot} data-swap={withStatus || undefined} aria-hidden="true">
      <span className={styles.glyph}>{node}</span>
      {withStatus ? status : null}
    </span>
  );

  const content = iconOnly ? (
    wrap(icon, 'only', true)
  ) : (
    <>
      {leading ? wrap(leadingIcon, 'leading', true) : null}
      <span className={styles.label} data-swap={(!leading && !trailing) || undefined}>
        {label}
      </span>
      {trailing ? wrap(trailingNodeIcon, 'trailing', !leading) : null}
      {!leading && !trailing ? status : null}
    </>
  );

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (blocked) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const common = {
    ...rest,
    className: className ? `${styles.root} ${className}` : styles.root,
    onClick: handleClick,
    title: iconOnly ? ariaLabel : disabledReason ? disabledReason : title,
    'aria-label': iconOnly ? ariaLabel : undefined,
    'aria-busy': busy || undefined,
    'aria-disabled': unavailable || undefined,
    'aria-describedby': disabledReason ? reasonId : rest['aria-describedby'],
    'aria-haspopup': menu ? ('menu' as const) : undefined,
    'aria-expanded': menu ? Boolean(expanded) : undefined,
    'data-variant': variant,
    'data-size': size,
    'data-icon': iconOnly ? 'only' : leading && trailing ? 'both' : trailing ? 'trailing' : leading ? 'leading' : 'none',
    'data-phase': phase === 'idle' ? undefined : phase,
    'data-force': forceState,
    'data-full-width': fullWidth || undefined,
  };

  const reason = disabledReason ? (
    <span id={reasonId} hidden>
      {disabledReason}
    </span>
  ) : null;

  if (href !== undefined) {
    return (
      <a ref={setRef as unknown as Ref<HTMLAnchorElement>} href={href} target={target} rel={rel} {...common}>
        {content}
        {reason}
      </a>
    );
  }
  return (
    <button ref={setRef as unknown as Ref<HTMLButtonElement>} type={type} {...common}>
      {content}
      {reason}
    </button>
  );
});
