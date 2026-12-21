/* A small tokenizer for Python, Java and C. Six colours: keyword, function, string, number, comment, plain. */
export type TokenKind = 'keyword' | 'function' | 'string' | 'number' | 'comment' | 'plain';
export interface Token { kind: TokenKind; text: string; start: number }

const KEYWORDS: Record<string, string[]> = {
  python: ['def', 'return', 'for', 'if', 'elif', 'else', 'while', 'in', 'not', 'and', 'or', 'import', 'from', 'class', 'pass', 'break', 'continue', 'True', 'False', 'None', 'lambda', 'with', 'as', 'try', 'except', 'raise'],
  java: ['public', 'private', 'static', 'void', 'int', 'long', 'double', 'float', 'char', 'boolean', 'String', 'class', 'return', 'for', 'if', 'else', 'while', 'new', 'import', 'package', 'true', 'false', 'null', 'break', 'continue', 'final', 'try', 'catch', 'throw'],
  c: ['int', 'long', 'double', 'float', 'char', 'void', 'return', 'for', 'if', 'else', 'while', 'struct', 'typedef', 'const', 'static', 'break', 'continue', 'sizeof', 'unsigned', 'switch', 'case'],
};
const alias = (l: string) => (l === 'cpp' ? 'c' : l);

/** Splits one line into coloured pieces. */
export function tokenizeLine(line: string, language: string): Token[] {
  const kw = new Set(KEYWORDS[alias(language)] ?? []);
  const out: Token[] = [];
  const push = (kind: TokenKind, text: string, start: number) => {
    if (!text) return;
    const last = out[out.length - 1];
    if (last && last.kind === kind && kind === 'plain') last.text += text;
    else out.push({ kind, text, start });
  };
  const hashComment = alias(language) === 'python';
  let i = 0;
  while (i < line.length) {
    const ch = line[i]!;
    const rest = line.slice(i);
    if (hashComment ? ch === '#' : rest.startsWith('//')) { push('comment', rest, i); break; }
    if (!hashComment && ch === '#') {
      const m = /^#\s*\w+/.exec(rest);
      if (m) {
        push('keyword', m[0], i); i += m[0].length;
        const inc = /^\s*(<[^>]*>|"[^"]*")/.exec(line.slice(i));
        if (inc) { push('plain', inc[0].slice(0, inc[0].length - inc[1]!.length), i); push('string', inc[1]!, i + inc[0].length - inc[1]!.length); i += inc[0].length; }
        continue;
      }
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < line.length && line[j] !== ch) j += line[j] === '\\' ? 2 : 1;
      push('string', line.slice(i, Math.min(j + 1, line.length)), i); i = Math.min(j + 1, line.length); continue;
    }
    const num = /^\d+(\.\d+)?/.exec(rest);
    if (num && !/\w/.test(line[i - 1] ?? '')) { push('number', num[0], i); i += num[0].length; continue; }
    const id = /^[A-Za-z_]\w*/.exec(rest);
    if (id) {
      const word = id[0];
      const next = line.slice(i + word.length).trimStart()[0];
      if (kw.has(word)) push('keyword', word, i);
      else if (next === '(') push('function', word, i);
      else push('plain', word, i);
      i += word.length; continue;
    }
    push('plain', ch, i); i += 1;
  }
  return out;
}
