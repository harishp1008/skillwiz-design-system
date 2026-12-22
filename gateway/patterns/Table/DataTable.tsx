import { useEffect, useId, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Checkbox } from '../../components/Checkbox';
import { Icon } from '../../components/Icon';
import { TableCell, cellAlign, type CellAlign, type CellType, type TableCellProps } from './TableCell';
import s from './DataTable.module.css';

export type TableDensity = 'sm' | 'md' | 'lg';
export type TableState = 'ready' | 'loading' | 'empty' | 'no-results' | 'error';
export type SortDirection = 'ascending' | 'descending';
export interface TableSort { key: string; direction: SortDirection }

export interface DataTableColumn {
  key: string;
  label: string;
  type: CellType;
  align?: CellAlign;
  sortable?: boolean;
  width?: string | number;
  editable?: boolean;
}

/** One record. Each column key holds that cell’s props (without the type), or a plain value. */
export type DataTableCell = Omit<TableCellProps, 'type'> & { type?: CellType; sortValue?: string | number };
export interface DataTableRow {
  id: string;
  /** The row’s name: the identity cell, and the label of its controls (“Select Priya R.”). */
  name: string;
  cells: Record<string, DataTableCell | string | number | boolean | null>;
}

export interface TableMessage { title: string; body: string; actionLabel?: string; onAction?: () => void }

export interface DataTableProps {
  columns: DataTableColumn[];
  rows: DataTableRow[];
  /** Row height: 48, 64 (default) or 72. Pick one per table. */
  density?: TableDensity;
  sort?: TableSort;
  defaultSort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  selectable?: boolean;
  selected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  state?: TableState;
  total?: number;
  onLoadMore?: () => void;
  loadingMore?: boolean;
  /** Read by screen readers; visually hidden. */
  caption: string;
  /** Tabs on the left; search, filters and Export on the right. */
  toolbar?: ReactNode;
  message?: TableMessage;
  /** Up to three actions for the bulk bar, the main one last. */
  bulkActions?: { label: (count: number) => string; onClick?: (ids: string[]) => void }[];
  onCellChange?: (rowId: string, key: string, value: string | number | boolean) => void;
  /** Documentation only: hold hover or focus on a row. */
  forceRow?: { id: string; state: 'hover' | 'focus' };
  /** Documentation only: draw the bulk bar in place instead of fixed to the bottom. */
  inlineBulkBar?: boolean;
  /** Documentation only: the counts and header checkbox the PDF figures draw, where the figure shows a slice of the rows. */
  figure?: { shown?: number; header?: 'none' };
  className?: string;
}

const NUMERIC: CellType[] = ['number', 'metric', 'fraction', 'progress', 'edit-on-click', 'number-input'];
const UNSORTABLE: CellType[] = ['status', 'tags', 'action', 'button', 'icons', 'menu', 'expand', 'drag'];
const firstDirection = (type: CellType): SortDirection => (NUMERIC.includes(type) ? 'descending' : 'ascending');

const asCell = (c: DataTableRow['cells'][string] | undefined): DataTableCell => (c !== null && typeof c === 'object' ? c : { value: c ?? null });
const sortKey = (c: DataTableCell) => c.sortValue ?? (typeof c.value === 'number' ? c.value : parseFloat(String(c.value)) || String(c.value ?? ''));

export interface BulkActionBarProps {
  count: number;
  total?: number;
  onClear?: () => void;
  onSelectAll?: () => void;
  actions?: { label: string; onClick?: () => void }[];
  inline?: boolean;
}

/** Count, Clear, up to three actions, the main one filled. Slides up from the bottom, centred. */
export function BulkActionBar({ count, total, onClear, onSelectAll, actions = [], inline }: BulkActionBarProps) {
  return (
    <div className={s.bulk} data-inline={inline || undefined} role="region" aria-label="Bulk actions">
      <span className={s.bulkCount} aria-live="polite">{count} selected</span>
      <button type="button" className={s.bulkClear} onClick={onClear}>Clear</button>
      {onSelectAll && total !== undefined && total > count ? <button type="button" className={s.bulkClear} onClick={onSelectAll}>Select all {total}</button> : null}
      <span className={s.bulkActions}>
        {actions.slice(0, 3).map((a, i, all) => <button key={a.label} type="button" className={i === all.length - 1 ? s.bulkMain : s.bulkBtn} onClick={a.onClick}>{a.label}</button>)}
      </span>
    </div>
  );
}

function SortGlyph({ direction }: { direction?: SortDirection }) {
  return <Icon name={direction === 'ascending' ? 'chevron-up' : direction === 'descending' ? 'chevron-down' : 'chevrons-up-down'} size="sm" className={direction ? undefined : s.idle} />;
}

/** Rows of records people scan, compare and act on. A real table: one header row, one record per row. */
export function DataTable({
  columns, rows, density = 'md', sort: sortProp, defaultSort, onSortChange, selectable, selected: selectedProp, onSelectionChange,
  state = 'ready', total, onLoadMore, loadingMore, caption, toolbar, message, bulkActions, onCellChange, forceRow, inlineBulkBar, figure, className,
}: DataTableProps) {
  const uid = useId();
  const [innerSort, setInnerSort] = useState(defaultSort);
  const sort = sortProp ?? innerSort;
  const [innerSel, setInnerSel] = useState<string[]>([]);
  const selected = selectedProp ?? innerSel;
  const [skeleton, setSkeleton] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [announce, setAnnounce] = useState('');

  useEffect(() => {
    if (state !== 'loading') { setSkeleton(false); return; }
    const t = window.setTimeout(() => setSkeleton(true), 300);
    return () => window.clearTimeout(t);
  }, [state]);

  const setSelected = (ids: string[]) => { if (selectedProp === undefined) setInnerSel(ids); onSelectionChange?.(ids); };

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key);
    if (!sort || !col) return rows;
    const dir = sort.direction === 'ascending' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = sortKey(asCell(a.cells[col.key]));
      const y = sortKey(asCell(b.cells[col.key]));
      const d = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
      return d * dir || a.name.localeCompare(b.name); // ties: identity A to Z
    });
  }, [rows, columns, sort]);

  const toggleSort = (c: DataTableColumn) => {
    const next: TableSort = sort?.key === c.key
      ? { key: c.key, direction: sort.direction === 'ascending' ? 'descending' : 'ascending' }
      : { key: c.key, direction: firstDirection(c.type) };
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
    const how = NUMERIC.includes(c.type) ? (next.direction === 'descending' ? 'highest first' : 'lowest first') : next.direction;
    setAnnounce(`Sorted by ${c.label}, ${how}`);
  };

  const ids = rows.map((r) => r.id);
  const on = selected.filter((id) => ids.includes(id));
  const all = ids.length > 0 && on.length === ids.length;
  const span = columns.length + (selectable ? 1 : 0);
  const showRows = state === 'ready' || (state === 'error' && rows.length > 0);
  const footer = showRows && total !== undefined;

  return (
    <div className={`${s.root} ${className ?? ''}`}>
      {toolbar ? <div className={s.toolbar}>{toolbar}</div> : null}
      <div className={s.scroll} onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)} data-scrolled={scrolled || undefined}>
        <table className={s.table} data-density={density} aria-busy={state === 'loading' || undefined}>
          <caption className={s.srOnly}>{caption}</caption>
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" className={s.pickCol}>
                  <Checkbox className={s.check} density="dense" aria-label={`Select all ${ids.length} shown`} checked={figure?.header ? false : all} indeterminate={!figure?.header && !all && on.length > 0} onChange={() => setSelected(all ? [] : ids)} />
                </th>
              ) : null}
              {columns.map((c) => {
                const align = c.align ?? cellAlign(c.type);
                const sortable = c.sortable && !UNSORTABLE.includes(c.type);
                const dir = sort?.key === c.key ? sort.direction : undefined;
                return (
                  <th key={c.key} scope="col" data-align={align} data-sorted={dir ? '' : undefined} aria-sort={dir} style={c.width !== undefined ? ({ width: c.width } as CSSProperties) : undefined}>
                    {sortable ? (
                      <button type="button" className={s.sort} onClick={() => toggleSort(c)}>{c.label}<SortGlyph direction={dir} /></button>
                    ) : ['action', 'button', 'icons', 'menu', 'expand', 'drag'].includes(c.type) && !c.label ? <span className={s.srOnly}>Actions</span> : c.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody
            onKeyDown={(e) => {
              // Enter saves and moves down a row, like a sheet.
              const el = e.target as HTMLElement;
              if (e.key !== 'Enter' || el.tagName !== 'INPUT' || !el.hasAttribute('data-cell-control')) return;
              const cell = el.closest('td, th') as HTMLTableCellElement | null;
              const next = cell?.parentElement?.nextElementSibling as HTMLTableRowElement | null;
              const target = next?.cells[cell!.cellIndex]?.querySelector<HTMLElement>('[data-cell-control]');
              if (target) window.setTimeout(() => target.focus(), 0);
            }}
          >
            {state === 'loading' && skeleton ? [0, 1, 2].map((i) => (
              <tr key={i} aria-hidden="true">
                {Array.from({ length: span }, (_, j) => <td key={j}><i className={s.bone} data-long={j === 0 ? '' : undefined} /></td>)}
              </tr>
            )) : null}
            {showRows ? sorted.map((r) => {
              const sel = on.includes(r.id);
              return (
                <tr key={r.id} data-selected={sel || undefined} data-force={forceRow?.id === r.id ? forceRow.state : undefined}>
                  {selectable ? (
                    <td className={s.pickCol}>
                      <Checkbox className={s.check} density="dense" aria-label={`Select ${r.name}`} checked={sel} onChange={(v) => setSelected(v ? [...on, r.id] : on.filter((x) => x !== r.id))} />
                    </td>
                  ) : null}
                  {columns.map((c, i) => {
                    const cell = asCell(r.cells[c.key]);
                    const type = cell.type ?? c.type;
                    const content = <TableCell label={type === 'identity' ? undefined : `${c.label || String(cell.value)} for ${r.name}`} {...cell} type={type} onCellChange={(v) => onCellChange?.(r.id, c.key, v)} />;
                    const align = c.align ?? cellAlign(c.type);
                    return c.type === 'identity' && i === 0
                      ? <th key={c.key} scope="row" data-align={align}>{content}</th>
                      : <td key={c.key} data-align={align}>{content}</td>;
                  })}
                </tr>
              );
            }) : null}
          </tbody>
        </table>
      </div>
      {!showRows && state !== 'loading' && message ? (
        <div className={s.message} role="status" id={`${uid}-msg`}>
          <p className={s.msgTitle}>{message.title}</p>
          <p className={s.msgBody}>{message.body}</p>
          {message.actionLabel ? <button type="button" className={s.link} onClick={message.onAction}>{message.actionLabel}</button> : null}
        </div>
      ) : null}
      {footer ? (
        <div className={s.footer}>
          <span>{loadingMore ? 'Loading 25 more…' : `Showing ${figure?.shown ?? rows.length} of ${new Intl.NumberFormat('en-US').format(total)}`}</span>
          {total > (figure?.shown ?? rows.length) && !loadingMore ? <button type="button" className={s.link} onClick={onLoadMore}>Load 25 more</button> : null}
        </div>
      ) : null}
      {selectable && on.length > 0 && bulkActions ? (
        <BulkActionBar
          count={on.length} inline={inlineBulkBar} onClear={() => setSelected([])}
          total={total} onSelectAll={all && total !== undefined && total > ids.length ? () => setSelected(ids) : undefined}
          actions={bulkActions.map((a) => ({ label: a.label(on.length), onClick: () => a.onClick?.(on) }))}
        />
      ) : null}
      <span className={s.srOnly} aria-live="polite">{announce}</span>
    </div>
  );
}
