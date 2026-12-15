import type { ReactNode } from 'react';
import { Button } from '../../Button';
import { Icon } from '../../Icon';
import s from './SpecForCode.module.css';

/** The repository every component page points at. */
export const REPO_URL = 'https://github.com/harishp1008/skillwiz-design-system';

export interface SpecProp {
  /** Prop name, or names that go together: `onClick, buttonLabel`. */
  prop: string;
  /** The type as written in code: `'sm' | 'md'`, `string`, `boolean`. */
  type: string;
  notes: ReactNode;
}

export interface SpecForCodeProps {
  /** “Avatar source”. */
  sourceLabel: string;
  /** Component folder from the repo root: `gateway/components/Avatar`. */
  sourcePath: string;
  /** Copy-paste code: the import and a few real uses. */
  code: string;
  props: SpecProp[];
}

/** “Spec for code”: where the source is, how to use it, and every prop. Same layout as the Campus pages. */
export function SpecForCode({ sourceLabel, sourcePath, code, props }: SpecForCodeProps) {
  const links = [
    { label: sourceLabel, path: sourcePath },
    { label: 'Component tokens', path: 'gateway/tokens/component/component.json' },
  ];
  return (
    <div className={s.spec}>
      <div className={s.links}>
        {links.map((l) => (
          <Button
            key={l.path}
            variant="link"
            href={`${REPO_URL}/tree/main/${l.path}`}
            target="_blank"
            rel="noreferrer"
            label={l.label}
            icon={<Icon name="arrow-up-right" size="md" />}
            iconPosition="trailing"
          />
        ))}
      </div>
      <pre className={s.pre}>{code}</pre>
      <div className={s.card}>
        <table className={s.table}>
          <thead><tr><th>Prop</th><th>Type</th><th>Notes</th></tr></thead>
          <tbody>
            {props.map((p) => (
              <tr key={p.prop}>
                <td><code className={s.code}>{p.prop}</code></td>
                <td>{p.type}</td>
                <td>{p.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
