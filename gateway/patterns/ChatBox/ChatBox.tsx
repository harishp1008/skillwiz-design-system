import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import s from './ChatBox.module.css';

export type ChatBoxSize = 's' | 'm' | 'l';
export type ChatBoxStatus = 'idle' | 'sending' | 'error' | 'unavailable';

const ROWS: Record<ChatBoxSize, { min: number; max: number }> = { s: { min: 1, max: 5 }, m: { min: 2, max: 5 }, l: { min: 5, max: 12 } };
const COUNTER_FROM = 0.8;
const DEFAULT_HINT = 'Enter to send · Shift + Enter for a new line';

export interface ChatBoxProps {
  /** S: one line, send inline. M: two lines and a toolbar. L: five lines and a toolbar. */
  size?: ChatBoxSize;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called with the text when the student sends. */
  onSend?: (value: string) => void;
  /** While Genie replies, send becomes Stop. */
  onStop?: () => void;
  /** Placeholder that names what Genie can help with here. Never “Type here…”. */
  placeholder?: string;
  /** The accessible name of the box: “Message Genie”. The context chip is added to it. */
  label?: string;
  /** What Genie can see, as a removable chip above the text. M and L only. */
  context?: string;
  onRemoveContext?: () => void;
  /** Keyboard hint on the left of the toolbar. M and L only. */
  hint?: string;
  /** Character limit. A counter shows past 80% of it, and send is off over it. */
  limit?: number;
  status?: ChatBoxStatus;
  /** What went wrong, under the box. The text stays so nothing is lost. */
  errorMessage?: string;
  onRetry?: () => void;
  /** Why the box can’t be used. Only when Genie is unavailable. */
  unavailableMessage?: string;
  /** Text next to the pulsing dot while Genie replies. */
  replyingLabel?: string;
  /** Documentation only: shows focus without the keyboard. */
  forceState?: 'focus';
  /** Documentation only: the character count to show, for a counter past the limit. */
  forceCount?: number;
  className?: string;
}

/** Where the student writes to Genie. A real textarea, one send button. */
export function ChatBox(props: ChatBoxProps) {
  const {
    size = 'm', value: valueProp, defaultValue = '', onChange, onSend, onStop, placeholder = 'Ask Genie…', label = 'Message Genie', context, onRemoveContext,
    hint = DEFAULT_HINT, limit, status = 'idle', errorMessage = 'Couldn’t send. Your message is still here.', onRetry, unavailableMessage = 'Genie is offline. Try again in a few minutes.',
    replyingLabel = 'Genie is replying…', forceState, forceCount, className,
  } = props;
  const uid = useId();
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  const toolbar = size !== 's';
  const sending = status === 'sending';
  const unavailable = status === 'unavailable';
  const count = forceCount ?? value.length;
  const over = limit !== undefined && count > limit;
  const showCounter = limit !== undefined && count > limit * COUNTER_FROM;
  const hasText = value.trim().length > 0;
  const canSend = hasText && !over && !unavailable && !sending;
  const { min, max } = ROWS[size];

  // Height grows line by line to the maximum, then scrolls inside. No animation.
  const fit = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const lh = parseFloat(getComputedStyle(el).lineHeight);
    const pad = el.offsetHeight - el.clientHeight;
    const rows = Math.min(max, Math.max(min, Math.round((el.scrollHeight - pad) / lh)));
    el.style.height = `${rows * lh + pad}px`;
    el.style.overflowY = el.scrollHeight - pad > max * lh ? 'auto' : 'hidden';
  }, [min, max]);
  useLayoutEffect(fit, [fit, value, size]);

  const set = (v: string) => { if (valueProp === undefined) setInner(v); onChange?.(v); };
  const send = () => {
    if (!canSend) return;
    onSend?.(value);
    if (valueProp === undefined) setInner('');
    ref.current?.focus(); // focus stays in the box for the next message
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
    else if (e.key === 'Escape') ref.current?.blur();
  };

  // The counter is announced only when it changes band: 80% and 100%.
  const band = limit === undefined ? 0 : count > limit ? 2 : count > limit * COUNTER_FROM ? 1 : 0;
  const [announce, setAnnounce] = useState('');
  const lastBand = useRef(0);
  useEffect(() => {
    if (band === lastBand.current) return;
    lastBand.current = band;
    setAnnounce(band === 0 ? '' : band === 1 ? `${count} of ${limit} characters` : `Over the limit by ${count - (limit ?? 0)} characters`);
  }, [band, count, limit]);

  const counterId = `${uid}-counter`;
  const errorId = `${uid}-error`;
  const describedBy = status === 'error' ? errorId : showCounter ? counterId : undefined;
  const name = context ? `${label} about ${context}` : label;

  const sendButton = sending ? (
    <button type="button" className={s.send} data-kind="stop" aria-label="Stop" onClick={onStop}>
      <Icon name="square" size="sm" className={s.stopMark} />
    </button>
  ) : (
    <button type="button" className={s.send} data-kind={canSend ? 'on' : 'off'} aria-label="Send" aria-disabled={!canSend} onClick={send}>
      <Icon name="arrow-up" size="md" />
    </button>
  );

  return (
    <div className={`${s.root} ${className ?? ''}`} data-size={size}>
      <div
        className={s.box}
        data-active={(focused || forceState === 'focus' || hasText) && !unavailable && status !== 'error' && !sending ? true : undefined}
        data-focus={forceState === 'focus' ? true : undefined}
        data-error={status === 'error' || undefined}
        data-unavailable={unavailable || undefined}
        onClick={(e) => { if (e.target === e.currentTarget) ref.current?.focus(); }}
      >
        {context && toolbar ? (
          <span className={s.chip}>
            <Icon name="sparkle" size="sm" />
            <span>{context}</span>
            {onRemoveContext ? <button type="button" className={s.chipRemove} aria-label={`Remove ${context}`} onClick={onRemoveContext}><Icon name="x" size="sm" /></button> : null}
          </span>
        ) : null}
        <div className={s.body}>
          <textarea
            ref={ref}
            className={s.text}
            rows={min}
            value={unavailable ? '' : sending ? '' : value}
            placeholder={unavailable ? unavailableMessage : sending ? '' : placeholder}
            aria-label={name}
            aria-describedby={describedBy}
            aria-invalid={status === 'error' ? true : undefined}
            disabled={unavailable}
            readOnly={sending}
            onChange={(e) => set(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {!toolbar ? sendButton : null}
        </div>
        {toolbar ? (
          <div className={s.toolbar}>
            {sending ? (
              <span className={s.replying}><i className={s.dot} aria-hidden="true" />{replyingLabel}</span>
            ) : showCounter ? (
              <span id={counterId} className={s.hint} data-over={over || undefined}>{count.toLocaleString('en-US')} / {limit?.toLocaleString('en-US')}</span>
            ) : unavailable ? <span /> : (
              <span className={s.hint}>{hint}</span>
            )}
            {sendButton}
          </div>
        ) : null}
      </div>
      {status === 'error' ? (
        <p id={errorId} className={s.error}>
          <Icon name="circle-alert" size="sm" />
          <span className={s.errorText}>{errorMessage}</span>
          {onRetry ? <button type="button" className={s.retry} onClick={onRetry}>Try again</button> : null}
        </p>
      ) : null}
      <span className={s.srOnly} aria-live="polite">{announce}</span>
    </div>
  );
}

/* ---------------- Prompt editor ---------------- */

export interface PromptEditorProps {
  /** The text as it will be handed on. */
  value: string;
  /** The text Genie wrote. When value differs, it reads “Edited by you” with a way back. */
  aiValue?: string;
  onChange?: (value: string) => void;
  /** First open, before the AI draft is ready. */
  loading?: boolean;
  loadingLabel?: string;
  /** The draft failed. Write my own replaces Set up goal. */
  failed?: boolean;
  failedTitle?: string;
  failedText?: ReactNode;
  /** Optional header: a title, a note and Edit prompt. Added when the screen needs it. */
  title?: string;
  /** Edit mode. Controlled; omit to let the box manage it. */
  editing?: boolean;
  defaultEditing?: boolean;
  onEditingChange?: (editing: boolean) => void;
  /** What Set up goal does next, in quiet text. */
  note?: string;
  onSetUp?: () => void;
  onDone?: () => void;
  onReset?: () => void;
  onTryAgain?: () => void;
  onWriteOwn?: () => void;
  emptyMessage?: string;
  className?: string;
}

/** Text Genie wrote for the student to read, edit and hand on. Read by default; becomes a box on Edit. */
export function PromptEditor(props: PromptEditorProps) {
  const {
    value, aiValue, onChange, loading, loadingLabel = 'Writing your goal prompt from your 14 evaluated results…', failed, failedTitle = 'We couldn’t write a prompt right now.',
    failedText, title, editing: editingProp, defaultEditing = false, onEditingChange, note = 'Opens Goals › New goal', onSetUp, onDone, onReset, onTryAgain, onWriteOwn,
    emptyMessage = 'Add a prompt to set up the goal, or reset to the AI version.', className,
  } = props;
  const uid = useId();
  const [innerEditing, setInnerEditing] = useState(defaultEditing);
  const editing = editingProp ?? innerEditing;
  const setEditing = (e: boolean) => { if (editingProp === undefined) setInnerEditing(e); onEditingChange?.(e); };
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const readRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const empty = !loading && !failed && value.trim() === '';
  const edited = aiValue !== undefined && value !== aiValue;

  // Edit prompt and Done move focus into and out of the box.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (editing) areaRef.current?.focus(); else readRef.current?.focus();
  }, [editing]);

  const rootRef = useRef<HTMLDivElement>(null);
  const reset = (
    <Button variant="link" size="sm" label="Reset to AI version" onClick={() => { onReset?.(); }} />
  );

  let core: ReactNode;
  if (failed) {
    core = (
      <div className={s.edCard}>
        <p className={s.edFailTitle}>{failedTitle}</p>
        <p className={s.edFailText}>{failedText ?? <><button type="button" className={s.retry} onClick={onTryAgain}>Try again</button>, or write your own and the goal page will use it.</>}</p>
      </div>
    );
  } else if (loading) {
    core = (
      <div className={s.edCard}>
        <div className={s.skeleton} aria-hidden="true"><i /><i /><i /><i /></div>
        <p className={s.edLoading}>{loadingLabel}</p>
      </div>
    );
  } else if (editing || empty) {
    core = (
      <div className={s.edBox} data-error={empty && !editing ? true : undefined} data-editing={editing || undefined}>
        <textarea
          ref={areaRef}
          className={s.edText}
          value={value}
          rows={empty ? 3 : 6}
          aria-label="Goal prompt"
          aria-invalid={empty ? true : undefined}
          aria-describedby={empty ? `${uid}-empty` : undefined}
          onChange={(e) => onChange?.(e.target.value)}
        />
        {empty ? <p id={`${uid}-empty`} className={s.error}><Icon name="circle-alert" size="sm" /><span className={s.errorText}>{emptyMessage}</span></p> : null}
      </div>
    );
  } else {
    core = (
      <div ref={readRef} className={s.edCard} role="button" tabIndex={0} aria-label="Goal prompt. Edit" onClick={() => setEditing(true)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setEditing(true); } }}>
        <p className={s.edRead}>{value}</p>
      </div>
    );
  }

  const canSetUp = !loading && !empty && !failed;
  return (
    <div ref={rootRef} className={`${s.ed} ${className ?? ''}`} onBlur={(e) => { if (editing && !e.currentTarget.contains(e.relatedTarget as Node | null) && editingProp === undefined) setEditing(false); }}>
      {title ? (
        <div className={s.edHeader}>
          <div>
            <p className={s.edTitle}>{title}</p>
            {edited ? <p className={s.edNote}>Edited by you · <button type="button" className={s.retry} onClick={onReset}>Reset to AI version</button></p> : null}
          </div>
          <Button variant="link" size="sm" label={editing ? 'Done' : 'Edit prompt'} onClick={() => { if (editing) onDone?.(); setEditing(!editing); }} />
        </div>
      ) : null}
      {core}
      <div className={s.edActions}>
        {failed ? (
          <Button variant="secondary" size="sm" label="Write my own" onClick={onWriteOwn} />
        ) : (
          <>
            <Button variant="primary" size="sm" label="Set up goal" icon={<Icon name="arrow-right" size="md" />} iconPosition="trailing" disabledReason={canSetUp ? null : loading ? 'The draft is not ready yet' : 'Add a prompt first'} onClick={onSetUp} />
            {canSetUp ? <Button variant="tertiary" size="sm" label="I’ve done this" onClick={onDone} /> : null}
            {!title && (edited || empty) && !editing ? reset : null}
          </>
        )}
        <span className={s.edNoteRight}>{note}</span>
      </div>
    </div>
  );
}
