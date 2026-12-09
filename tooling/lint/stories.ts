// Story rules for both systems:
// - every story file sets parameters.spec = { source, version } on its meta, and a non-null source must exist on disk;
// - every story title starts with its system's section;
// - every component and pattern story file exports Guidelines (tagged 'guidelines') and Playground.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SYSTEMS, rel, root, walk } from './files.ts';

export const SECTION = { gateway: 'Gateway', campus: 'Campus' } as const;

export function storyErrors(): string[] {
  const errors: string[] = [];
  for (const system of SYSTEMS) {
    const dir = join(root, system);
    if (!existsSync(dir)) continue;
    for (const file of walk(dir, (p) => p.endsWith('.stories.tsx'))) {
      const r = rel(file);
      const text = readFileSync(file, 'utf8');
      const title = /title:\s*'([^']+)'/.exec(text)?.[1];
      if (!title?.startsWith(`${SECTION[system]}/`)) errors.push(`${r}: title must start with "${SECTION[system]}/"`);
      const spec = /spec:\s*\{\s*source:\s*(null|'[^']*')\s*,\s*version:\s*(null|'[^']*')\s*\}/.exec(text);
      if (!spec) errors.push(`${r}: meta must set parameters.spec = { source, version }`);
      else if (spec[1] !== 'null') {
        const src = spec[1]!.slice(1, -1);
        if (!src.startsWith(`specs/${system}/`)) errors.push(`${r}: spec source must be under specs/${system}/`);
        if (!existsSync(join(root, src))) errors.push(`${r}: spec file ${src} does not exist`);
      }
      if (r.startsWith(`${system}/components/`) || r.startsWith(`${system}/patterns/`)) {
        if (!/export const Guidelines\b/.test(text)) errors.push(`${r}: missing Guidelines story`);
        if (!/tags:\s*\[[^\]]*'guidelines'/.test(text)) errors.push(`${r}: Guidelines must be tagged 'guidelines'`);
        if (!/export const \w*Playground\b/.test(text)) errors.push(`${r}: missing a Playground story (Playground, or <Part>Playground on multi-part pages)`);
      }
    }
  }
  return errors;
}
