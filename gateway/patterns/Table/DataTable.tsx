import { isValidElement, useId, useEffect, useMemo, useState, type CSSProperties, type KeyboardEventHandler, type MouseEventHandler, type ReactElement, type ReactNode } from 'react';
import { Checkbox } from '../../components/Checkbox';
import { Icon } from '../../components/Icon';
import { TableCell, cellAlign, type CellType } from './TableCell';
import s from './DataTable.module.css';

export type TableSpacing = 'compact' | 'default' | 'comfortable';
export type SortOrder = 'ASC' | 'DESC';

export interface HeadCellType {
  key: string;
  content: ReactNode | string;
  cellType?: CellType;
  align?: 'start' | 'end';
  isSortable?: boolean;
  /** Percentage of the table. */
  width?: number;
  shouldTruncate?: boolean;
  isIconOnlyHeader?: boolean;
  ascendingSortTooltip?: string;
  descendingSortTooltip?: string;
}
export interface HeadType { cells: HeadCellType[] }

export interface RowCellType {
  /** Sort value, not the shown text. */
  key?: string | number;
  content: ReactNode | string;
  colSpan?: number;
  isEditable?: boolean;
  onChange?: (value: string | number | boolean) => unknown;
  testId?: string;
}

export interface RowType {
  key: string;
  cells: RowCellType[];
  onClick?: MouseEventHandler;
  onKeyPress?: KeyboardEventHandler;
  isHighlighted?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  testId?: string;
}

export interface RankEnd { sourceIndex: number; sourceKey: string; destination?: { index: number; beforeKey?: string; afterKey?: string } }

export interface DataTableProps {
  caption?: ReactNode;
  label?: string;
  head: HeadType;
  rows: RowType[];
  spacing?: TableSpacing;
  sortKey?: string;
  sortOrder?: SortOrder;
  defaultSortKey?: string;
  defaultSortOrder?: SortOrder;
  onSort?: (sort: { key: string; sortOrder: SortOrder }) => void;
  isSelectable?: boolean;
  selectedRowKeys?: string[];
  onSelect?: (keys: string[]) => void;
  isLoading?: boolean;
  loadingLabel?: string;
  emptyView?: ReactElement;
  errorView?: ReactElement;
  rowsPerPage?: number;
  totalRows?: number;
  onLoadMore?: () => void;
  isRankable?: boolean;
  onRankEnd?: (result: RankEnd) => void;
  highlightedRowIndex?: number | number[];
  isFixedSize?: boolean;
  testId?: string;
  /** Composition slot (not a prop in the PDF): tabs, search, filters and Export. */
  toolbar?: ReactNode;
  /** Composition slot (not a prop in the PDF): up to three bulk actions, the main one last. */
  bulkActions?: { label: (count: number) => string; onClick?: (keys: string[]) => void }[];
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
const INPUTS: CellType[] = ['text-input', 'number-input', 'select', 'date-input', 'switch', 'checkbox', 'edit-on-click'];
const firstOrder = (type: CellType): SortOrder => (NUMERIC.includes(type) ? 'DESC' : 'ASC');

const plain = (c: unknown): c is string | number | boolean => ['string', 'number', 'boolean'].includes(typeof c);
/** The text of a cell: the content itself, or the value of the TableCell it holds. */
const textOf = (c: ReactNode): string => (plain(c) ? String(c) : isValidElement<{ value?: unknown }>(c) && c.props.value != null ? String(c.props.value) : '');
const sortValue = (c?: RowCellType) => c?.key ?? (typeof c?.content === 'number' ? c.content : parseFloat(textOf(c?.content)) || textOf(c?.content));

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

function SortGlyph({ order }: { order?: SortOrder }) {
  return <Icon name={order === 'ASC' ? 'chevron-up' : order === 'DESC' ? 'chevron-down' : 'chevrons-up-down'} size="sm" className={order ? undefined : s.idle} />;
}

/** Rows of records people scan, compare and act on. A real table: one header row, one record per row. */
export function DataTable({
  caption, label, head, rows, spacing = 'default', sortKey, sortOrder, defaultSortKey, defaultSortOrder = 'ASC', onSort,
  isSelectable, selectedRowKeys, onSelect, isLoading, loadingLabel = 'Loading table', emptyView, errorView, rowsPerPage = 25, totalRows, onLoadMore,
  isRankable, onRankEnd, highlightedRowIndex, isFixedSize, testId, toolbar, bulkActions, forceRow, inlineBulkBar, figure, className,
}: DataTableProps) {
  const uid = useId();
  const columns = head.cells;
  const typeOf = (c: HeadCellType): CellType => c.cellType ?? 'text';
  const alignOf = (c: HeadCellType) => (c.align ? (c.align === 'end' ? 'right' : 'left') : cellAlign(typeOf(c)));
  const nameOf = (r: RowType) => textOf(r.cells[Math.max(0, columns.findIndex((c) => typeOf(c) === 'identity'))]?.content) || r.key;
  const test = (part: string) => (testId ? `${testId}--${part}` : undefined);

  const [innerSort, setInnerSort] = useState(defaultSortKey ? { key: defaultSortKey, sortOrder: defaultSortOrder } : undefined);
  const sort = isRankable ? undefined : sortKey ? { key: sortKey, sortOrder: sortOrder ?? 'ASC' } : innerSort;
  const [innerSel, setInnerSel] = useState<string[]>(() => rows.filter((r) => r.isSelected).map((r) => r.key));
  const selected = selectedRowKeys ?? innerSel;
  const [skeleton, setSkeleton] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [announce, setAnnounce] = useState('');
  const [held, setHeld] = useState<{ from: number; to: number }>();

  const loadingMore = Boolean(isLoading) && rows.length > 0;
  useEffect(() => {
    if (!isLoading) { setSkeleton(false); return; }
    const t = window.setTimeout(() => setSkeleton(true), 300);
    return () => window.clearTimeout(t);
  }, [isLoading]);

  const setSelected = (keys: string[]) => { if (selectedRowKeys === undefined) setInnerSel(keys); onSelect?.(keys); };

  const sortAt = columns.findIndex((c) => c.key === sort?.key);
  const sorted = useMemo(() => {
    if (!sort || sortAt < 0) return rows;
    const dir = sort.sortOrder === 'ASC' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = sortValue(a.cells[sortAt]);
      const y = sortValue(b.cells[sortAt]);
      const d = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
      return d * dir || nameOf(a).localeCompare(nameOf(b)); // ties: identity A to Z
    });
  }, [rows, columns, sortAt, sort?.sortOrder]);

  const toggleSort = (c: HeadCellType) => {
    const next: { key: string; sortOrder: SortOrder } = { key: c.key, sortOrder: sort?.key === c.key ? (sort.sortOrder === 'ASC' ? 'DESC' : 'ASC') : firstOrder(typeOf(c)) };
    if (sortKey === undefined) setInnerSort(next);
    onSort?.(next);
    const how = NUMERIC.includes(typeOf(c)) ? (next.sortOrder === 'DESC' ? 'highest first' : 'lowest first') : next.sortOrder === 'ASC' ? 'ascending' : 'descending';
    setAnnounce(`Sorted by ${textOf(c.content) || c.key}, ${how}`);
  };

  const rank = (from: number, to: number) => {
    if (from === to || !sorted[from]) return;
    const rest = sorted.filter((_, i) => i !== from);
    onRankEnd?.({ sourceIndex: from, sourceKey: sorted[from].key, destination: { index: to, beforeKey: rest[to - 1]?.key, afterKey: rest[to]?.key } });
  };

  const ids = rows.filter((r) => !r.isDisabled).map((r) => r.key);
  const on = selected.filter((id) => ids.includes(id));
  const all = ids.length > 0 && on.length === ids.length;
  const span = columns.length + (isSelectable ? 1 : 0);
  const showRows = rows.length > 0 || (!isLoading && !errorView && !emptyView);
  const view = errorView ?? (!isLoading && rows.length === 0 ? emptyView : undefined);
  const footer = rows.length > 0 && totalRows !== undefined;
  const shown = figure?.shown ?? rows.length;
  const highlighted = ([] as number[]).concat(highlightedRowIndex ?? []);

  const renderCell = (c: HeadCellType, cell: RowCellType | undefined, r: RowType) => {
    const type = typeOf(c);
    const content = cell?.content;
    let out: ReactNode = content;
    if (content == null || plain(content)) {
      const input = INPUTS.includes(type);
      const editable = input && cell?.isEditable && !r.isDisabled;
      const as: CellType = input && !editable ? (type === 'switch' || type === 'checkbox' ? 'boolean' : type === 'number-input' || type === 'edit-on-click' ? 'number' : 'text') : type;
      out = <TableCell type={as} value={content ?? null} label={as === 'identity' ? undefined : as === 'drag' ? `Reorder ${nameOf(r)}` : as === 'menu' ? `More actions for ${nameOf(r)}` : as === 'expand' ? `Show details for ${nameOf(r)}` : as === 'action' || as === 'button' ? `${String(content ?? '')} ${nameOf(r)}` : `${textOf(c.content) || String(content ?? '')} for ${nameOf(r)}`} onCellChange={cell?.onChange} />;
    }
    return type === 'identity' && r.onClick ? <button type="button" className={s.rowLink} onClick={(e) => { e.stopPropagation(); r.onClick?.(e); }}>{out}</button> : out;
  };

  return (
    <div className={`${s.root} ${className ?? ''}`}>
      {toolbar ? <div className={s.toolbar}>{toolbar}</div> : null}
      <div className={s.scroll} onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)} data-scrolled={scrolled || undefined}>
        <table className={s.table} data-density={spacing} data-fixed={isFixedSize || undefined} aria-label={caption ? undefined : label} aria-busy={isLoading || undefined} data-testid={test('table')}>
          {caption ? <caption className={s.caption}>{caption}</caption> : null}
          <thead data-testid={test('head')}>
            <tr>
              {isSelectable ? (
                <th scope="col" className={s.pickCol}>
                  <Checkbox className={s.check} density="dense" aria-label={`Select all ${ids.length} shown`} checked={figure?.header ? false : all} indeterminate={!figure?.header && !all && on.length > 0} onChange={() => setSelected(all ? [] : ids)} />
                </th>
              ) : null}
              {columns.map((c) => {
                const sortable = c.isSortable && !isRankable && !UNSORTABLE.includes(typeOf(c));
                const order = sort?.key === c.key ? sort.sortOrder : undefined;
                const next = order ? (order === 'ASC' ? 'DESC' : 'ASC') : firstOrder(typeOf(c));
                const text = c.isIconOnlyHeader ? <span className={s.srOnly}>{c.content}</span> : c.content;
                return (
                  <th key={c.key} scope="col" data-align={alignOf(c)} data-sorted={order ? '' : undefined} data-icon-only={c.isIconOnlyHeader || undefined} aria-sort={order ? (order === 'ASC' ? 'ascending' : 'descending') : undefined} style={c.width !== undefined ? ({ width: `${c.width}%` } as CSSProperties) : undefined}>
                    {sortable ? (
                      <button type="button" className={s.sort} title={next === 'ASC' ? (c.ascendingSortTooltip ?? 'Sort ascending') : (c.descendingSortTooltip ?? 'Sort descending')} onClick={() => toggleSort(c)}>
                        {text}<SortGlyph order={order} />
                      </button>
                    ) : text}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody
            onKeyDown={(e) => {
              const el = e.target as HTMLElement;
              const tr = el.closest('tr') as HTMLTableRowElement | null;
              // Reorder from the drag handle: Space picks up and drops, arrows move.
              if (isRankable && el.getAttribute('aria-label')?.startsWith('Reorder') && tr) {
                const i = tr.sectionRowIndex;
                if (e.key === ' ') {
                  e.preventDefault();
                  if (held) { rank(held.from, held.to); setHeld(undefined); setAnnounce(`Dropped at ${held.to + 1}`); } else { setHeld({ from: i, to: i }); setAnnounce(`Picked up row ${i + 1}`); }
                } else if (held && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
                  e.preventDefault();
                  const to = Math.max(0, Math.min(sorted.length - 1, held.to + (e.key === 'ArrowUp' ? -1 : 1)));
                  setHeld({ ...held, to }); setAnnounce(`Move to ${to + 1} of ${sorted.length}`);
                } else if (held && e.key === 'Escape') { setHeld(undefined); setAnnounce('Move cancelled'); }
                return;
              }
              // Enter saves and moves down a row, like a sheet.
              if (e.key !== 'Enter' || el.tagName !== 'INPUT' || !el.hasAttribute('data-cell-control')) return;
              const cell = el.closest('td, th') as HTMLTableCellElement | null;
              const target = (tr?.nextElementSibling as HTMLTableRowElement | null)?.cells[cell!.cellIndex]?.querySelector<HTMLElement>('[data-cell-control]');
              if (target) window.setTimeout(() => target.focus(), 0);
            }}
          >
            {isLoading && !rows.length && skeleton ? [0, 1, 2].map((i) => (
              <tr key={i} aria-hidden="true">
                {Array.from({ length: span }, (_, j) => <td key={j}><i className={s.bone} data-long={j === 0 ? '' : undefined} /></td>)}
              </tr>
            )) : null}
            {showRows ? sorted.map((r, ri) => {
              const sel = on.includes(r.key) || Boolean(r.isSelected);
              let col = 0;
              return (
                <tr
                  key={r.key} data-selected={sel || undefined} data-disabled={r.isDisabled || undefined} data-clickable={r.onClick ? '' : undefined}
                  data-highlight={r.isHighlighted || highlighted.includes(ri) || undefined} data-target={held?.to === ri || undefined}
                  data-force={forceRow?.id === r.key ? forceRow.state : undefined} data-testid={r.testId ?? test(`row-${r.key}`)}
                  onClick={r.onClick ? (e) => { if (!(e.target as HTMLElement).closest('button, a, input, select, label')) r.onClick?.(e); } : undefined}
                  onKeyPress={r.onKeyPress}
                  draggable={isRankable || undefined}
                  onDragStart={isRankable ? (e) => e.dataTransfer.setData('text/plain', String(ri)) : undefined}
                  onDragOver={isRankable ? (e) => e.preventDefault() : undefined}
                  onDrop={isRankable ? (e) => { e.preventDefault(); rank(Number(e.dataTransfer.getData('text/plain')), ri); } : undefined}
                >
                  {isSelectable ? (
                    <td className={s.pickCol}>
                      <Checkbox className={s.check} density="dense" aria-label={`Select ${nameOf(r)}`} checked={sel} disabled={r.isDisabled} onChange={(v) => setSelected(v ? [...on, r.key] : on.filter((x) => x !== r.key))} />
                    </td>
                  ) : null}
                  {r.cells.map((cell, i) => {
                    const c = columns[col];
                    if (!c) return null;
                    col += cell.colSpan ?? 1;
                    const props = { key: c.key, colSpan: cell.colSpan, 'data-align': alignOf(c), 'data-wrap': c.shouldTruncate === false || undefined, 'data-testid': cell.testId ?? test(`cell-${r.key}-${c.key}`) };
                    const { key, ...rest } = props;
                    return typeOf(c) === 'identity' && i === 0
                      ? <th key={key} scope="row" {...rest}>{renderCell(c, cell, r)}</th>
                      : <td key={key} {...rest}>{renderCell(c, cell, r)}</td>;
                  })}
                </tr>
              );
            }) : null}
          </tbody>
        </table>
      </div>
      {isLoading && !rows.length ? <span className={s.srOnly} role="status">{loadingLabel}</span> : null}
      {view ? <div className={s.message} role="status" id={`${uid}-msg`}>{view}</div> : null}
      {footer ? (
        <div className={s.footer}>
          <span>{loadingMore ? `Loading ${rowsPerPage} more…` : `Showing ${shown} of ${new Intl.NumberFormat('en-US').format(totalRows)}`}</span>
          {totalRows > shown && !loadingMore ? <button type="button" className={s.link} onClick={onLoadMore}>Load {rowsPerPage} more</button> : null}
        </div>
      ) : null}
      {isSelectable && on.length > 0 && bulkActions ? (
        <BulkActionBar
          count={on.length} inline={inlineBulkBar} onClear={() => setSelected([])}
          total={totalRows} onSelectAll={all && totalRows !== undefined && totalRows > ids.length ? () => setSelected(ids) : undefined}
          actions={bulkActions.map((a) => ({ label: a.label(on.length), onClick: () => a.onClick?.(on) }))}
        />
      ) : null}
      <span className={s.srOnly} aria-live="polite">{announce}</span>
    </div>
  );
}
