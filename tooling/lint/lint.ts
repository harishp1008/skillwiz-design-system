// npm run lint: import boundaries, raw values in component CSS, and story rules.
import { boundaryErrors } from './boundaries.ts';
import { rawValueErrors } from './raw-values.ts';
import { storyErrors } from './stories.ts';

const groups: [string, string[]][] = [
  ['boundaries', boundaryErrors()],
  ['raw values', rawValueErrors()],
  ['stories', storyErrors()],
];
let failed = false;
for (const [name, errors] of groups) {
  if (errors.length) {
    failed = true;
    console.error(`lint ${name}: ${errors.length} problem(s)`);
    for (const e of errors) console.error(`  ${e}`);
  } else console.log(`lint ${name}: ok`);
}
process.exit(failed ? 1 : 0);
