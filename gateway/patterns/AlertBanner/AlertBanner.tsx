import { useRef, useState, type ElementType, type ReactElement, type ReactNode } from 'react';
import { Icon, type IconName } from '../../components/Icon';
import s from './AlertBanner.module.css';

export type AlertAppearance = 'information' | 'warning' | 'error' | 'success' | 'neutral';

export interface AlertBannerProps {
  /** What kind of message it is. */
  appearance?: AlertAppearance;
  /** One sentence: what happened. */
  title: string;
  /** Inline content runs after the title. A <p> goes under it. */
  children?: ReactNode;
  /** One small secondary Button, or one link. */
  actions?: ReactElement;
  /** Only for a more exact icon, like the shield. */
  icon?: ElementType;
  /** The icon’s name for screen readers. */
  iconLabel?: string;
  /** Shows the close button. Not for warning, error or neutral. */
  isDismissible?: boolean;
  /** Save that it was closed, so it doesn’t come back. */
  onDismiss?: () => void;
  layout?: 'auto' | 'inline' | 'stacked';
  /** Spinner instead of the icon, for work in progress. */
  isLoading?: boolean;
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  testId?: string;
  /** Only when it appears after page load: “alert” for an error after an action, else “status”. Also plays the entry. */
  role?: 'alert' | 'status';
}

const kinds: Record<AlertAppearance, { icon?: IconName; label: string }> = {
  information: { icon: 'info', label: 'Information' },
  warning: { icon: 'triangle-alert', label: 'Warning' },
  error: { icon: 'circle-alert', label: 'Error' },
  success: { icon: 'circle-check', label: 'Success' },
  neutral: { label: 'Live' },
};

const focusables = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** A strip in the page about something that is still true. No timer: it stays until the situation changes. */
export function AlertBanner({
  appearance = 'information', title, children, actions, icon: Custom, iconLabel, isDismissible = false,
  onDismiss, layout = 'auto', isLoading = false, headingLevel: Heading = 'h2', testId, role,
}: AlertBannerProps) {
  const [phase, setPhase] = useState<'enter' | 'idle' | 'leave' | 'gone'>(role ? 'enter' : 'idle');
  const root = useRef<HTMLDivElement>(null);
  if (phase === 'gone') return null;

  const kind = kinds[appearance];
  const closable = isDismissible && (appearance === 'information' || appearance === 'success');

  const finish = () => {
    if (phase === 'enter') setPhase('idle');
    if (phase !== 'leave') return;
    const node = root.current;
    const next = node && Array.from(document.querySelectorAll<HTMLElement>(focusables))
      .find((el) => !node.contains(el) && node.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    next?.focus();
    setPhase('gone');
    onDismiss?.();
  };

  return (
    <div
      ref={root} className={s.root} data-phase={phase} data-testid={testId}
      onAnimationEnd={(e) => { if (e.target === e.currentTarget) finish(); }}
    >
      <div className={s.box} role={role} data-appearance={appearance} data-layout={layout} data-close={closable || undefined}>
        <div className={s.lead}>
          <span className={s.icon} role="img" aria-label={iconLabel ?? kind.label}>
            {isLoading ? <span className={s.spinner} /> : Custom ? <Custom /> : kind.icon ? <Icon name={kind.icon} size="md" /> : <span className={s.dot} />}
          </span>
          <div className={s.content}>
            <Heading className={s.title}>{title}</Heading>
            {children ? <div className={s.text}>{' '}{children}</div> : null}
          </div>
        </div>
        {actions ? <div className={s.actions}>{actions}</div> : null}
        {closable ? (
          <button type="button" className={s.close} aria-label={`Close ${title}`} onClick={() => setPhase('leave')}>
            <Icon name="x" size="md" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
