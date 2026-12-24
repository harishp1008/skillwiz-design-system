import {
  Children, cloneElement, createContext, isValidElement, useContext, useEffect, useId, useLayoutEffect, useRef, useState,
  type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type RefObject, type SyntheticEvent, type TouchEvent,
} from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { ConfirmationContent } from './ConfirmationDialog';
import s from './Dialog.module.css';
import { useModal } from './useModal';

export type ModalWidth = 'small' | 'medium' | 'large' | 'full';

interface ModalContextValue { titleId: string; descId: string; isLoading: boolean; close?: (event: SyntheticEvent) => void }
const ModalContext = createContext<ModalContextValue>({ titleId: '', descId: '', isLoading: false });

export interface ModalSurfaceProps {
  children: ReactNode;
  width?: ModalWidth;
  isLoading?: boolean;
  titleId?: string;
  descId?: string;
  onCloseClick?: (event: SyntheticEvent) => void;
  className?: string;
}

/** The panel on its own, without the scrim or focus handling. Used by ModalDialog and by figures. */
export function ModalSurface({ children, width = 'medium', isLoading = false, titleId, descId, onCloseClick, className }: ModalSurfaceProps) {
  const uid = useId();
  return (
    <ModalContext.Provider value={{ titleId: titleId ?? `${uid}-title`, descId: descId ?? `${uid}-desc`, isLoading, close: onCloseClick }}>
      <div className={`${s.surface} ${className ?? ''}`} data-width={width}>{children}</div>
    </ModalContext.Provider>
  );
}

export function ModalTitle({ children }: { children: ReactNode }) {
  const { titleId } = useContext(ModalContext);
  return <h2 id={titleId} className={s.title} tabIndex={-1}>{children}</h2>;
}

export function ModalHeader({ children, description }: { children: ReactNode; description?: ReactNode }) {
  const { descId, isLoading, close } = useContext(ModalContext);
  return (
    <header className={s.header}>
      <div className={s.headText}>
        {children}
        {description ? <p id={descId} className={s.desc}>{description}</p> : null}
      </div>
      <span className={s.close}>
        <Button variant="tertiary" size="sm" iconOnly ariaLabel="Close" icon={<Icon name="x" size="md" />} disabled={isLoading} onClick={close} />
      </span>
    </header>
  );
}

export function ModalBody({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 1);
    check();
    el.addEventListener('scroll', check);
    const watch = new ResizeObserver(check);
    watch.observe(el);
    Array.from(el.children).forEach((child) => watch.observe(child));
    return () => { el.removeEventListener('scroll', check); watch.disconnect(); };
  }, [children]);
  return <div ref={ref} className={s.body} data-more={more || undefined}>{children}</div>;
}

export function ModalFooter({ children, note }: { children?: ReactNode; note?: ReactNode }) {
  const { isLoading } = useContext(ModalContext);
  const actions = Children.toArray(children).filter(isValidElement) as ReactElement<{ loading?: boolean; label?: string }>[];
  return (
    <footer className={s.footer}>
      {note ? <div className={s.footNote}>{note}</div> : null}
      <div className={s.actions} data-modal-actions>
        {actions.map((action, i) => (isLoading && i === actions.length - 1 ? cloneElement(action, { loading: true }) : action))}
      </div>
      <span className={s.srOnly} aria-live="polite">{isLoading ? actions.at(-1)?.props.label : ''}</span>
    </footer>
  );
}

export interface ModalDialogProps {
  children: ReactNode;
  /** 420, 560, 720, or the window less its margin. */
  width?: ModalWidth;
  /** Close button, Esc, scrim or swipe. Not called while isLoading. */
  onClose?: (event: SyntheticEvent) => void;
  shouldCloseOnOverlayClick?: boolean;
  /** A ref starts focus somewhere other than the default. */
  autoFocus?: boolean | RefObject<HTMLElement | null>;
  shouldReturnFocus?: boolean | RefObject<HTMLElement | null>;
  isLoading?: boolean;
  /** Closing asks “Discard your changes?” in the same panel. */
  hasUnsavedChanges?: boolean;
  /** What would be lost: “The 3 tags you picked won’t be added.” */
  discardDescription?: string;
}

/** A panel over the page for one short task. It is open for as long as it is mounted. */
export function ModalDialog({
  children, width = 'medium', onClose, shouldCloseOnOverlayClick = true, autoFocus = true,
  shouldReturnFocus = true, isLoading = false, hasUnsavedChanges = false, discardDescription = '',
}: ModalDialogProps) {
  const uid = useId();
  const [asking, setAsking] = useState(false);
  const wasAsking = useRef(false);
  const { ref, closing, leave } = useModal(shouldReturnFocus);
  const title = useRef('');

  const finish = (event: SyntheticEvent) => leave(() => onClose?.(event));
  const requestClose = (event: SyntheticEvent) => {
    if (isLoading) return;
    if (hasUnsavedChanges) setAsking(true);
    else finish(event);
  };

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || autoFocus === false || asking) return;
    const target = typeof autoFocus === 'object' ? autoFocus.current
      : dialog.querySelector<HTMLElement>(`.${s.body} input:checked`)
        ?? dialog.querySelector<HTMLElement>(`.${s.body} :is(input, textarea, select):not(:disabled)`)
        ?? dialog.querySelector<HTMLElement>(`.${s.title}`);
    if (!wasAsking.current) target?.focus();
    wasAsking.current = false;
  }, [asking]); // eslint-disable-line react-hooks/exhaustive-deps

  // A new step has a new heading: move focus there so the change is announced.
  useEffect(() => {
    const heading = ref.current?.querySelector<HTMLElement>(`.${s.title}`);
    if (!heading) return;
    if (title.current && title.current !== heading.textContent) heading.focus();
    title.current = heading.textContent ?? '';
  });

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Enter' || event.defaultPrevented || asking) return;
    const el = event.target as HTMLElement;
    // Text areas, tag fields and anything that already answers Enter keep it.
    if (!(el instanceof HTMLInputElement) || el.getAttribute('role') === 'combobox' || el.dataset.ownEnter !== undefined) return;
    event.preventDefault();
    if (!isLoading) ref.current?.querySelector<HTMLElement>('[data-modal-actions] > :last-child')?.click();
  };

  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && shouldCloseOnOverlayClick && !hasUnsavedChanges) requestClose(event);
  };

  const drag = useRef<number | null>(null);
  const onTouchStart = (event: TouchEvent<HTMLDialogElement>) => {
    drag.current = (event.target as HTMLElement).closest('header') ? event.touches[0]!.clientY : null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLDialogElement>) => {
    if (drag.current !== null && event.changedTouches[0]!.clientY - drag.current > 80) requestClose(event);
    drag.current = null;
  };

  const leaveChanges = () => { wasAsking.current = false; setAsking(false); };

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      data-width={width}
      data-closing={closing || undefined}
      data-asking={asking || undefined}
      role={asking ? 'alertdialog' : 'dialog'}
      aria-modal="true"
      aria-labelledby={asking ? `${uid}-ask` : `${uid}-title`}
      aria-describedby={asking ? `${uid}-ask-desc` : `${uid}-desc`}
      onCancel={(event) => { event.preventDefault(); if (asking) leaveChanges(); else requestClose(event); }}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={s.swap} hidden={asking}>
        <ModalSurface width={width} isLoading={isLoading} titleId={`${uid}-title`} descId={`${uid}-desc`} onCloseClick={requestClose}>{children}</ModalSurface>
      </div>
      {asking ? (
        <div className={s.surface} data-width={width} data-confirm>
          <ConfirmationContent
            titleId={`${uid}-ask`} descId={`${uid}-ask-desc`}
            title="Discard your changes?" description={discardDescription}
            confirmText="Discard" cancelText="Keep editing"
            onConfirm={finish} onCancel={leaveChanges} focusCancel
          />
        </div>
      ) : null}
    </dialog>
  );
}
