// Shared file walking for the lint scripts. No design values live in tooling/.
import { readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
/** The design systems. They share nothing; only tooling/ is common. */
export const SYSTEMS = ['ai-learn', 'campus'] as const;
export type SystemName = (typeof SYSTEMS)[number];

const SKIP = new Set(['node_modules', 'dist', 'storybook-static', '.git']);

export function walk(dir: string, test: (path: string) => boolean): string[] {
  const out: string[] = [];
  const go = (d: string) => {
    for (const name of readdirSync(d)) {
      if (SKIP.has(name)) continue;
      const p = join(d, name);
      if (statSync(p).isDirectory()) go(p);
      else if (test(p)) out.push(p);
    }
  };
  go(dir);
  return out;
}

export const rel = (p: string) => relative(root, p).split('\\').join('/');

/** Which system a repo path belongs to, or 'tooling', or null for everything else. */
export function ownerOf(path: string): SystemName | 'tooling' | null {
  const top = rel(path).split('/')[0];
  if (top === 'tooling') return 'tooling';
  return (SYSTEMS as readonly string[]).includes(top ?? '') ? (top as SystemName) : null;
}
