import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Stepper.module.css';

export type StepState = 'done' | 'current' | 'upcoming' | 'gate' | 'locked';
export type StepperOrientation = 'vertical' | 'horizontal';
export type StepperDensity = 'default' | 'dense' | 'touch';

export interface StepperStep {
  id: string;
  state: StepState;
  /** Names the outcome of the step, not “Step 2”. */
  title: ReactNode;
  /** One line of what happens in the step. Keep it on every step or none. */
  description?: ReactNode;
  /** The number on the marker. Defaults to the step’s position. Not shown on done, gate or locked steps. */
  number?: ReactNode;
  /** Current step only: the status tag, “In progress · you’re here”. */
  tag?: string;
  /** Gate only: the orange caption above the title. */
  caption?: string;
  /** Optional text link on a done step: “Revisit”. */
  action?: string;
  /** Makes the row a link. Only done and current steps can be interactive. */
  href?: string;
  onActivate?: () => void;
  /** Hidden text for screen readers, e.g. “Locked until the practice set is done”. Built from `stepNoun` when left out. */
  hiddenText?: string;
  /** Documentation only: hold hover or focus for the figures. */
  forceState?: 'hover' | 'focus';
}

export interface StepperProps {
  /** Names the list with the total: “Milestones, 4 of 11 done”. */
  label: string;
  steps: StepperStep[];
  /** Vertical for long sequences with detail per step. Horizontal for two to four short steps. */
  orientation?: StepperOrientation;
  /** Dense: sixteen between steps, titles only. Touch: interactive rows at least 44 tall. */
  density?: StepperDensity;
  /** “Milestone”, for hidden text such as “Milestone 4, done”. */
  stepNoun?: string;
  /** More than three done steps at the start fold into one summary row that expands in place. */
  collapseDone?: { title: ReactNode; description?: ReactNode };
  defaultExpanded?: boolean;
  /** On load, scroll the list so the current step is visible. */
  scrollToCurrent?: boolean;
  /** A horizontal stepper stacks to vertical when its own width is under the breakpoint. Turn off only for documentation figures. */
  restack?: boolean;
  className?: string;
}

/** Under this width a horizontal stepper restacks into the vertical layout. */
const BREAKPOINT = 560;

const STATE_TEXT: Record<StepState, string> = { done: 'done', current: 'in progress', upcoming: 'not started', gate: 'checkpoint', locked: 'locked' };

function Marker({ step, number }: { step: StepperStep; number: ReactNode }) {
  return (
    <span className={s.marker} aria-hidden="true">
      {step.state === 'done' ? <Icon name="check" size="sm" /> : null}
      {step.state === 'gate' ? <Icon name="flag" size="sm" /> : null}
      {step.state === 'locked' ? <Icon name="lock" size="sm" /> : null}
      {step.state === 'current' || step.state === 'upcoming' ? <span className={s.number}>{number}</span> : null}
    </span>
  );
}

function Row({ step, index, stepNoun, hidden, id }: { step: StepperStep; index: number; stepNoun?: string; hidden?: boolean; id?: string }) {
  const number = step.number ?? index + 1;
  const interactive = (step.state === 'done' || step.state === 'current') && (step.href || step.onActivate);
  const spoken = step.hiddenText ?? (stepNoun ? `${stepNoun} ${number}, ${STATE_TEXT[step.state]}` : undefined);
  const text = (
    <>
      {step.state === 'gate' && step.caption ? <span className={s.caption}>{step.caption}</span> : null}
      {step.state === 'current' && step.tag ? <span className={s.tag}>{step.tag}</span> : null}
      <span className={s.titleLine}>
        <span className={s.title}>{step.title}</span>
        {step.action && interactive ? <span className={s.action}>{step.action}</span> : null}
      </span>
      {step.description ? <span className={s.desc}>{step.description}</span> : null}
    </>
  );
  const Tag = step.href ? 'a' : 'button';
  return (
    <li
      id={id}
      className={s.step}
      data-state={step.state}
      data-interactive={interactive || undefined}
      data-force={step.forceState}
      aria-current={step.state === 'current' ? 'step' : undefined}
      hidden={hidden}
    >
      <Marker step={step} number={number} />
      <span className={s.line} aria-hidden="true" />
      <span className={s.body}>
        {spoken ? <span className={s.srOnly}>{spoken}. </span> : null}
        {interactive ? (
          <Tag className={s.link} href={step.href} type={step.href ? undefined : 'button'} onClick={step.onActivate}>{text}</Tag>
        ) : text}
      </span>
    </li>
  );
}

/** An ordered list of steps with a marker per step and a connector between them. */
export function Stepper({ label, steps, orientation = 'vertical', density = 'default', stepNoun, collapseDone, defaultExpanded = false, scrollToCurrent = false, restack = true, className }: StepperProps) {
  const uid = useId();
  const [open, setOpen] = useState(defaultExpanded);
  const listRef = useRef<HTMLOListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(true);
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el || orientation !== 'horizontal' || !restack || typeof ResizeObserver === 'undefined') return;
    const measure = () => setWide(el.clientWidth >= BREAKPOINT);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [orientation, restack]);
  const layout = orientation === 'horizontal' && wide ? 'row' : 'column';
  const leadingDone = steps.findIndex((x) => x.state !== 'done');
  const folded = collapseDone && (leadingDone === -1 ? steps.length : leadingDone) > 3 ? (leadingDone === -1 ? steps.length : leadingDone) : 0;

  useEffect(() => {
    if (scrollToCurrent) listRef.current?.querySelector('[aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
  }, [scrollToCurrent]);

  const foldedIds = steps.slice(0, folded).map((x) => `${uid}-${x.id}`).join(' ');
  return (
    <div ref={frameRef} className={`${s.frame} ${className ?? ''}`}>
    <ol ref={listRef} className={s.root} aria-label={label} data-orientation={orientation} data-layout={layout} data-density={density}>
      {folded && collapseDone ? (
        <li className={s.step} data-state="done" data-summary>
          <span className={s.marker} aria-hidden="true"><Icon name="check" size="sm" /></span>
          <span className={s.line} aria-hidden="true" />
          <span className={s.body}>
            <button type="button" className={`${s.link} ${s.summary}`} aria-expanded={open} aria-controls={foldedIds} onClick={() => setOpen((v) => !v)}>
              <span className={s.titleLine}><span className={s.title}>{collapseDone.title}</span></span>
              {collapseDone.description ? <span className={s.desc}>{collapseDone.description}</span> : null}
            </button>
          </span>
        </li>
      ) : null}
      {steps.map((step, i) => (
        <Row key={step.id} id={i < folded ? `${uid}-${step.id}` : undefined} hidden={i < folded && !open} step={step} index={i} stepNoun={stepNoun} />
      ))}
    </ol>
    </div>
  );
}

/** One marker on its own, for documentation tables and figures. Same look as inside a stepper. */
export function StepMarker({ state, number, size = 'lg' }: { state: StepState; number?: ReactNode; size?: 'lg' | 'md' }) {
  return (
    <span className={s.markerOnly} data-size={size}>
      <span className={s.step} data-state={state}>
        <Marker step={{ id: 'm', state, title: '' }} number={number} />
      </span>
    </span>
  );
}
