import { useEffect, useRef, useState } from 'react';
import { DATE_FORMAT_HINT, formatDate, inRange, parseDate, type IsoDate } from './dateTime';

interface Options {
  current: IsoDate | null;
  /** Called with the new value: a real date inside the limits, or null. */
  set: (value: IsoDate | null) => void;
  min?: IsoDate;
  max?: IsoDate;
  today: IsoDate;
  /** Documentation only: text to start with, to show what a typo looks like. */
  initialText?: string;
}

/** What is allowed, in words, for the out-of-range message. */
export function rangeMessage(min?: IsoDate, max?: IsoDate): string {
  if (min && max) return `Pick a date from ${formatDate(min)} to ${formatDate(max)}.`;
  if (min) return `Pick a date from ${formatDate(min)}.`;
  return `Pick a date up to ${formatDate(max ?? '')}.`;
}

/** The text of a date field: what was typed, what it means, and what to say when it is wrong. Typing keeps its text on an error. */
export function useDateText({ current, set, min, max, today, initialText }: Options) {
  const [draft, setDraft] = useState(initialText ?? (current ? formatDate(current) : ''));
  const [problem, setProblem] = useState<string | undefined>();
  const emitted = useRef<IsoDate | null | undefined>(undefined);

  /* A value that came from outside replaces the text. A value we just reported ourselves does not, so a typo stays on screen. */
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (emitted.current !== undefined && emitted.current === current) return;
    emitted.current = undefined;
    setDraft(current ? formatDate(current) : '');
    setProblem(undefined);
  }, [current]);

  const check = (text: string): { value: IsoDate | null; problem?: string } => {
    const r = parseDate(text, today);
    if (!r.ok) {
      if (r.reason === 'empty') return { value: null };
      return { value: null, problem: r.reason === 'nonexistent' ? `That date doesn’t exist. Use ${DATE_FORMAT_HINT}.` : `Use ${DATE_FORMAT_HINT}, like ${formatDate(today)}.` };
    }
    if (!inRange(r.value, min, max)) return { value: null, problem: rangeMessage(min, max) };
    return { value: r.value };
  };

  return {
    draft,
    problem,
    /** Typing. Once an error shows, it is re-checked on every key so it clears when fixed. */
    change(text: string) {
      setDraft(text);
      if (problem) setProblem(check(text).problem);
    },
    /** Blur or Enter: read the text, show the full date back in one format, or say what is wrong. */
    commit(text: string) {
      const r = check(text);
      setProblem(r.problem);
      emitted.current = r.value;
      setDraft(r.value ? formatDate(r.value) : text.trim());
      set(r.value);
    },
    /** Picked in the calendar, or cleared. */
    pick(value: IsoDate | null) {
      setProblem(undefined);
      emitted.current = undefined;
      setDraft(value ? formatDate(value) : '');
      set(value);
    },
  };
}
