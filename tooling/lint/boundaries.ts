// Fails when ai-learn/ imports from campus/ (or the reverse), or when tooling/ imports from either system.
// Checks relative imports in TS/TSX and @import / url() in CSS.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { ownerOf, rel, root, walk } from './files.ts';

const SPEC = /(?:import|export)[^'"]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|^\s*import\s+['"]([^'"]+)['"]|@import\s+(?:url\()?['"]?([^'")\s;]+)|url\(\s*['"]?([^'")]+)/gm;

export function boundaryErrors(): string[] {
  const errors: string[] = [];
  const dirs = ['ai-learn', 'campus', 'tooling'].map((d) => join(root, d)).filter(existsSync);
  for (const dir of dirs) {
    for (const file of walk(dir, (p) => /\.(tsx?|css)$/.test(p))) {
      const from = ownerOf(file);
      const text = readFileSync(file, 'utf8');
      for (const m of text.matchAll(SPEC)) {
        const spec = m.slice(1).find(Boolean);
        if (!spec || !spec.startsWith('.')) continue;
        const target = ownerOf(resolve(dirname(file), spec.split('?')[0] ?? spec));
        if (target === null || target === from) continue;
        if (from === 'tooling' || target !== 'tooling') errors.push(`${rel(file)}: ${from} may not import from ${target} (${spec})`);
      }
    }
  }
  return errors;
}
