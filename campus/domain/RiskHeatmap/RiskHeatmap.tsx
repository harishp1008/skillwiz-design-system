import { createContext, useContext, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { riskLevel } from '../../components/shared/riskIcons';
import { Tooltip } from '../../components/Tooltip';
import s from './RiskHeatmap.module.css';

export interface RiskHeatmapStudent {
  id: string;
  name: string;
  /** 0 to 100. High from 70, medium 40 to 69, low below 40. */
  risk: number;
}

export interface RiskHeatmapProps {
  /** Name for screen readers. */
  label: string;
  /** Drawn in the order given. */
  students: RiskHeatmapStudent[];
  /** The student in the main view. */
  currentId?: string;
  /** Gets the student’s id. */
  onSelect?: (id: string) => void;
  /** Shows the four-item legend. */
  legend?: boolean;
}

/** Holds one name open, for documentation samples only. */
export const HeatmapOpenContext = createContext<string | null>(null);

/** As many squares as fit, read from the sizes in use. */
function useColumns(fallback: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fit = () => {
      const style = getComputedStyle(el);
      const size = parseFloat(style.getPropertyValue('--cmp-heatmap-cell-size'));
      const gap = parseFloat(style.getPropertyValue('--cmp-heatmap-cell-gap'));
      if (size > 0 && el.clientWidth > 0) setColumns(Math.max(1, Math.floor((el.clientWidth + gap) / (size + gap))));
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return [ref, columns] as const;
}

/** One small square for each student. The whole grid is one Tab stop. */
export function RiskHeatmap({ label, students, currentId, onSelect, legend = true }: RiskHeatmapProps) {
  const open = useContext(HeatmapOpenContext);
  const [gridRef, columns] = useColumns(students.length || 1);
  const [focusId, setFocusId] = useState<string | null>(null);
  const has = (id: string | null | undefined) => students.some((student) => student.id === id);
  const stop = has(focusId) ? focusId : has(currentId) ? currentId : students[0]?.id;

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = students[index + step];
    if (!next) return;
    setFocusId(next.id);
    gridRef.current?.querySelectorAll<HTMLButtonElement>('button')[index + step]?.focus();
  };

  const rows: RiskHeatmapStudent[][] = [];
  for (let i = 0; i < students.length; i += columns) rows.push(students.slice(i, i + columns));

  return (
    <div className={s.root}>
      <div ref={gridRef} className={s.grid} role="grid" aria-label={label}>
        {rows.map((row, r) => (
          <div key={r} className={s.row} role="row">
            {row.map((student, column) => {
              const level = riskLevel(student.risk);
              const current = student.id === currentId;
              const index = r * columns + column;
              const align = column < 3 ? 'start' : column >= columns - 3 ? 'end' : 'center';
              return (
                <span key={student.id} className={s.slot} role="gridcell" aria-selected={current}>
                  <Tooltip content={`${student.name} · ${level} risk`} align={align} open={open === student.id ? true : undefined}>
                    <button
                      type="button"
                      className={s.cell}
                      data-part="cell"
                      data-level={level}
                      data-current={current || undefined}
                      aria-current={current || undefined}
                      aria-label={`${student.name}, ${level} risk`}
                      tabIndex={student.id === stop ? 0 : -1}
                      onFocus={() => setFocusId(student.id)}
                      onKeyDown={(event) => move(event, index)}
                      onClick={() => onSelect?.(student.id)}
                    />
                  </Tooltip>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {legend ? (
        <ul className={s.legend}>
          {([['high', 'High'], ['medium', 'Medium'], ['low', 'Low'], ['viewing', 'Now viewing']] as const).map(([key, text]) => (
            <li key={key}>
              <span className={s.swatch} data-level={key === 'viewing' ? 'low' : key} data-current={key === 'viewing' || undefined} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
