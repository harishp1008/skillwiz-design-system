import { useId, useLayoutEffect, useRef, type RefObject, type SyntheticEvent } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import s from './Dialog.module.css';
import { useModal } from './useModal';

export type ConfirmationAppearance = 'warning' | 'danger';

export interface ConfirmationContentProps {
  /** The question: “Delete this draft?”. */
  title: string;
  /** What will happen. */
  description: string;
  appearance?: ConfirmationAppearance;
  /** Goes ahead: “Exit test”, “Delete draft”. */
  confirmText: string;
  /** The safe answer. */
  cancelText?: string;
  onConfirm?: (event: SyntheticEvent) => void;
  onCancel?: (event: SyntheticEvent) => void;
  isLoading?: boolean;
  titleId?: string;
  descId?: string;
  focusCancel?: boolean;
  /** Documentation only: shows the focus ring on the safe answer. */
  forceFocus?: boolean;
}

/** Icon, question, consequence and the two answers. Used by ConfirmationDialog, ModalDialog and figures. */
export function ConfirmationContent({
  title, description, appearance = 'warning', confirmText, cancelText = 'Cancel', onConfirm, onCancel,
  isLoading = false, titleId, descId, focusCancel = false, forceFocus = false,
}: ConfirmationContentProps) {
  const uid = useId();
  const cancel = useRef<HTMLElement>(null);
  const danger = appearance === 'danger';
  useLayoutEffect(() => { if (focusCancel) cancel.current?.focus(); }, [focusCancel]);
  const safe = (
    <Button
      key="cancel" ref={cancel} variant={danger ? 'secondary' : 'primary'} label={cancelText} disabled={isLoading}
      forceState={forceFocus ? 'focus' : undefined} onClick={(e) => onCancel?.(e)}
    />
  );
  const go = <Button key="confirm" variant={danger ? 'destructive' : 'secondary'} label={confirmText} loading={isLoading} onClick={(e) => onConfirm?.(e)} />;
  return (
    <>
      <div className={s.ask}>
        <span className={s.tile} data-appearance={appearance} aria-hidden="true"><Icon name={danger ? 'trash-2' : 'triangle-alert'} size="md" /></span>
        <div className={s.headText}>
          <h2 id={titleId ?? `${uid}-title`} className={s.title}>{title}</h2>
          {description ? <p id={descId ?? `${uid}-desc`} className={s.desc} aria-live="assertive">{description}</p> : null}
        </div>
      </div>
      {/* The main answer sits last, so it is on the right, and on top when the answers stack. */}
      <div className={s.answers}>{danger ? [safe, go] : [go, safe]}</div>
      <span className={s.srOnly} aria-live="polite">{isLoading ? confirmText : ''}</span>
    </>
  );
}

export interface ConfirmationDialogProps extends Omit<ConfirmationContentProps, 'titleId' | 'descId' | 'focusCancel' | 'forceFocus'> {
  /** Pass a ref when the row that opened it is gone. */
  shouldReturnFocus?: boolean | RefObject<HTMLElement | null>;
}

/** One question before something is lost. No slot, no close button: only the two answers close it. */
export function ConfirmationDialog({ shouldReturnFocus = true, onCancel, ...content }: ConfirmationDialogProps) {
  const uid = useId();
  const { ref, closing, leave } = useModal(shouldReturnFocus);
  const cancel = (event: SyntheticEvent) => { if (!content.isLoading) leave(() => onCancel?.(event)); };
  return (
    <dialog
      ref={ref}
      className={s.dialog}
      data-width="small"
      data-asking
      data-closing={closing || undefined}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={`${uid}-title`}
      aria-describedby={`${uid}-desc`}
      onCancel={(event) => { event.preventDefault(); cancel(event); }}
    >
      <div className={s.surface} data-width="small" data-confirm>
        <ConfirmationContent {...content} onCancel={cancel} titleId={`${uid}-title`} descId={`${uid}-desc`} focusCancel />
      </div>
    </dialog>
  );
}
