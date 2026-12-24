import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../../../components/Button';
import { ConfirmationContent, type ConfirmationContentProps } from '../ConfirmationDialog';
import { ModalBody, ModalFooter, ModalHeader, ModalSurface, ModalTitle, type ModalSurfaceProps } from '../ModalDialog';
import s from './DialogDocs.module.css';

/** A still dialog for a figure: not focusable, no scrim of its own. */
export function Panel({ title, description, note, actions, children, ...surface }: Omit<ModalSurfaceProps, 'children'> & { title: string; description?: string; note?: ReactNode; actions?: ReactNode; children?: ReactNode }) {
  return (
    <ModalSurface width="small" {...surface}>
      <ModalHeader description={description}><ModalTitle>{title}</ModalTitle></ModalHeader>
      {children ? <ModalBody>{children}</ModalBody> : null}
      <ModalFooter note={note}>{actions}</ModalFooter>
    </ModalSurface>
  );
}
export const Ask = ({ className, ...p }: ConfirmationContentProps & { className?: string }) => (
  <div className={className} style={{ display: 'contents' }}>
    <ModalSurface width="small"><ConfirmationContent {...p} /></ModalSurface>
  </div>
);
export const two = (second: string, main: string, props: { loading?: boolean; off?: boolean } = {}) => [
  <Button key="a" variant="secondary" label={second} />,
  <Button key="b" variant="primary" label={main} loading={props.loading} disabled={props.off} />,
];
/** A scaled-down, inert figure. */
export const Zoom = ({ at, children }: { at: number; children: ReactNode }) => (
  <div className={s.zoom} style={{ zoom: at } as CSSProperties} inert>{children}</div>
);
export const Shade = ({ children, at = 0.8, size }: { children: ReactNode; at?: number; size?: 'short' | 'tall' }) => (
  <div className={s.shade} data-short={size === 'short' || undefined} data-tall={size === 'tall' || undefined}><Zoom at={at}>{children}</Zoom></div>
);
export const Figure = ({ name, note, children }: { name: string; note: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
    {children}
    <h3 style={{ margin: '16px 0 6px', fontSize: 15 }}>{name}</h3>
    <p style={{ margin: 0, color: 'var(--gw-color-text-secondary)' }}>{note}</p>
  </div>
);

export interface Callout { n: number; label: string; x: number; y: number; side: 'left' | 'right' | 'top'; to: number }
/** Numbered pins with leader lines, positioned from the panel’s top left corner. */
export function Callouts({ items }: { items: Callout[] }) {
  return (
    <>
      {items.map(({ n, label, x, y, side, to }) => {
        const top = side === 'top';
        const len = top ? to - y : side === 'left' ? to - x : x - to;
        const note: CSSProperties = top ? { left: x - 16, top: y, translate: '-100% -50%' } : side === 'left' ? { left: x - 11, top: y - 31 } : { left: x + 11, top: y - 31, translate: '-100% 0' };
        return (
          <span key={n} aria-hidden="true">
            <span className={s.note} style={note}>{label}</span>
            <span className={s.mark} data-side={side} style={{ left: x, top: y, '--len': `${len}px` } as CSSProperties}>{n}</span>
            <span className={s.dot} style={{ left: top ? x : to, top: top ? to : y }} />
          </span>
        );
      })}
    </>
  );
}
