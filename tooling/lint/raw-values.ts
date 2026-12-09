// Fails on raw design values in component CSS: hex colours, rgb()/hsl(), and numbers with a length or time unit.
// Component CSS is <system>/components/** and <system>/patterns/** *.module.css outside docs/ folders. Values belong in tokens.
// A line may carry "/* raw-ok: <reason> */" for values CSS cannot take from a token (media queries,
// the visually hidden pattern, reduced-motion overrides).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SYSTEMS, rel, root, walk } from './files.ts';

const RAW = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(|(?<![\w-])-?\d*\.?\d+(?:px|rem|em|ms|s|vh|vw|pt)\b/gi;

export function rawValueErrors(): string[] {
  const errors: string[] = [];
  for (const system of SYSTEMS) {
    for (const dir of ['components', 'patterns'].map((d) => join(root, system, d))) {
    if (!existsSync(dir)) continue;
    for (const file of walk(dir, (p) => p.endsWith('.module.css') && !/[\\/]docs[\\/]/.test(p))) {
      const lines = readFileSync(file, 'utf8').split('\n');
      let inComment = false;
      lines.forEach((line, i) => {
        if (/raw-ok:/.test(line)) return;
        let code = '';
        for (let j = 0; j < line.length; j++) {
          if (!inComment && line.startsWith('/*', j)) { inComment = true; j++; continue; }
          if (inComment && line.startsWith('*/', j)) { inComment = false; j++; continue; }
          if (!inComment) code += line[j];
        }
        for (const m of code.matchAll(RAW)) errors.push(`${rel(file)}:${i + 1}: raw value "${m[0]}"; use a token`);
      });
    }
    }
  }
  return errors;
}
