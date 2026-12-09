import { Icon } from '../../components/Icon';
import s from './LocationList.module.css';

export interface LocationOption {
  id: string;
  name: string;
  /** A second line: “Phagwara · default”. */
  detail: string;
}

export interface LocationListProps {
  options: LocationOption[];
  /** The current location, ticked. */
  currentId: string;
  onSelect?: (option: LocationOption) => void;
  className?: string;
}

/** The listbox under the location selector: the student's locations, the current one ticked. Choosing one reloads the page for that location. */
export function LocationList({ options, currentId, onSelect, className }: LocationListProps) {
  return (
    <div className={`${s.panel} ${className ?? ''}`}>
      <div className={s.label} id="gw-location-label">Your locations</div>
      <ul className={s.list} role="listbox" aria-labelledby="gw-location-label">
        {options.map((o) => {
          const current = o.id === currentId;
          return (
            <li key={o.id} role="option" aria-selected={current} className={s.row} data-current={current || undefined} tabIndex={0} onClick={() => onSelect?.(o)} onKeyDown={(e) => { if (e.key === 'Enter') onSelect?.(o); }}>
              <Icon name="map-pin" className={s.pin} />
              <span className={s.text}>
                <span className={s.name}>{o.name}</span>
                <span className={s.detail}>{o.detail}</span>
              </span>
              {current ? <Icon name="check" className={s.check} /> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
