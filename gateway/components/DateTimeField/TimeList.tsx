import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { SelectMenu, type SelectOption } from '../Select/Select';
import s from './DateTimeField.module.css';

export interface TimeListProps {
  options: SelectOption[];
  value?: string;
  /** Where the list starts: the chosen time, or near now. */
  start?: string;
  label: string;
  onPick: (value: string) => void;
  /** Move focus into the list when it opens. */
  takeFocus?: boolean;
  /** Documentation only: the row drawn under the pointer, or null for none. */
  drawActive?: string | null;
}

/** The Select's list: same rows, a tick on the chosen one. Up and Down move, typing jumps to a time, Enter picks. */
export function TimeList({ options, value, start, label, onPick, takeFocus, drawActive }: TimeListProps) {
  const uid = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const enabled = options.filter((o) => !o.disabled);
  const first = value ?? start ?? enabled[0]?.value;
  const [active, setActive] = useState(first);
  const list = () => wrap.current?.querySelector<HTMLUListElement>('[role="listbox"]');

  /* Start with the chosen time in view, without scrolling the page. */
  useEffect(() => {
    const ul = list(); const row = ul?.querySelector<HTMLElement>(`[id="${uid}-${first}"]`);
    if (ul && row) ul.scrollTop = row.offsetTop - ul.offsetTop - row.offsetHeight * 2;
    if (ul) { ul.tabIndex = -1; if (takeFocus) ul.focus({ preventScroll: true }); }
  }, [takeFocus]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const ul = list(); if (!ul || !active) return;
    ul.setAttribute('aria-activedescendant', `${uid}-${active}`);
    const row = ul.querySelector<HTMLElement>(`[id="${uid}-${active}"]`); if (!row) return;
    const top = row.offsetTop - ul.offsetTop;
    if (top < ul.scrollTop) ul.scrollTop = top;
    else if (top + row.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = top + row.offsetHeight - ul.clientHeight;
  }, [active, uid]);

  const onKeyDown = (e: KeyboardEvent) => {
    const at = enabled.findIndex((o) => o.value === active);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(enabled[Math.min(enabled.length - 1, Math.max(0, at + (e.key === 'ArrowDown' ? 1 : -1)))]?.value);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (active) onPick(active);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at > 600 ? '' : typed.current.text) + e.key.toLowerCase(), at: now };
      /* “3”, “3p” and “15:30” all find their row: digits from the start, then AM or PM if typed. */
      const digits = typed.current.text.replace(/\D/g, '');
      const half = typed.current.text.match(/[ap]/)?.[0];
      const hit = digits
        ? enabled.find((o) => o.label.replace(/\D/g, '').startsWith(digits) && (!half || o.label.toLowerCase().includes(`${half}m`)))
        : undefined;
      if (hit) setActive(hit.value);
    }
  };

  return (
    <div ref={wrap} className={s.times} onKeyDown={onKeyDown}>
      <SelectMenu options={options} value={value} activeValue={drawActive === undefined ? active : drawActive ?? undefined} idPrefix={uid} listboxId={`${uid}-list`} label={label} onPick={onPick} onActive={setActive} />
    </div>
  );
}
