export type CodeLanguage = 'ts' | 'html';

export type CodeTokenKind =
  | 'plain'
  | 'keyword'
  | 'decorator'
  | 'function'
  | 'variable'
  | 'property'
  | 'type'
  | 'string'
  | 'number'
  | 'comment'
  | 'tag'
  | 'attribute';

export interface CodeToken {
  readonly kind: CodeTokenKind;
  readonly text: string;
}

const KEYWORDS = new Set(
  (
    'abstract as async await break case catch class const continue default delete do else enum ' +
    'export extends false finally for function if implements import in instanceof interface let new null of ' +
    'private protected public readonly return satisfies static super switch this throw true try ' +
    'typeof undefined var while yield'
  ).split(' '),
);

const PRIMITIVE_TYPES = new Set('any bigint boolean never number object string unknown void'.split(' '));

const TS_COMMENT = /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/y;
const TS_STRING = /'(?:\\.|[^'\\\n])*'?|"(?:\\.|[^"\\\n])*"?/y;
const TS_NUMBER = /\d[\w.]*/y;
const TS_DECORATOR = /@[\p{L}_$][\p{L}\p{N}_$]*/uy;
const TS_IDENTIFIER = /[\p{L}_$][\p{L}\p{N}_$]*/uy;

const HTML_COMMENT = /<!--[\s\S]*?(?:-->|$)/y;
const HTML_CONTROL_FLOW =
  /@(?:else if|if|else|for|empty|switch|case|default|defer|placeholder|loading|error|let)\b/y;
const HTML_TAG_NAME = /<\/?[a-zA-Z][\w-]*/y;
const HTML_TAG_BODY = /(?:"[^"]*"|'[^']*'|(?!\/?>)[^"'])*/y;
const HTML_TAG_END = /\/?>|["'][\s\S]*/y;
const HTML_ATTRIBUTE = /[^\s=>/"']+/y;
const HTML_ATTRIBUTE_VALUE = /"[^"]*"?|'[^']*'?/y;

function matchAt(pattern: RegExp, source: string, index: number): string | undefined {
  pattern.lastIndex = index;
  return pattern.exec(source)?.[0];
}

/** Índice logo após o fechamento que equilibra a abertura em `start`, ou o fim do texto. */
function findBalancedEnd(source: string, start: number, open: string, close: string): number {
  let depth = 0;
  for (let index = start; index < source.length; index++) {
    if (source[index] === open) {
      depth++;
    } else if (source[index] === close && --depth === 0) {
      return index + 1;
    }
  }
  return source.length;
}

/** Junta vizinhos do mesmo tipo e descarta vazios, para gerar menos elementos na tela. */
function mergeTokens(tokens: readonly CodeToken[]): CodeToken[] {
  const merged: CodeToken[] = [];
  for (const token of tokens) {
    const last = merged.at(-1);
    if (last?.kind === token.kind) {
      merged[merged.length - 1] = { kind: token.kind, text: last.text + token.text };
    } else if (token.text) {
      merged.push(token);
    }
  }
  return merged;
}

function classifyIdentifier(name: string, before: string, after: string): CodeTokenKind {
  const isMember = /\.\s*$/.test(before) && !before.endsWith('...');
  if (!isMember && KEYWORDS.has(name)) {
    return 'keyword';
  }
  if (!isMember && PRIMITIVE_TYPES.has(name)) {
    return 'type';
  }
  if (/\bfunction\s+$/.test(before)) {
    return 'function';
  }
  // PascalCase é tipo; TUDO_MAIÚSCULO é constante.
  if (/^\p{Lu}/u.test(name) && (name.length === 1 || /\p{Ll}/u.test(name))) {
    return 'type';
  }
  if (/^\s*(?:<[^()=;]*>)?\(/.test(after)) {
    return 'function';
  }
  const isObjectKey = /[{,]\s*$/.test(before) && /^\s*:/.test(after);
  return isMember || isObjectKey ? 'property' : 'variable';
}

/** Texto entre crases: as expressões `${}` são código, e `template:` do Angular é HTML. */
function tokenizeTemplateLiteral(
  source: string,
  start: number,
): { tokens: CodeToken[]; end: number } {
  const isAngularTemplate = /\btemplate:\s*$/.test(source.slice(0, start));
  const tokens: CodeToken[] = [];
  let index = start + 1;
  let textStart = start;

  while (index < source.length && source[index] !== '`') {
    if (source[index] === '\\') {
      index += 2;
    } else if (!isAngularTemplate && source.startsWith('${', index)) {
      const end = findBalancedEnd(source, index + 1, '{', '}');
      tokens.push(
        { kind: 'string', text: source.slice(textStart, index) },
        { kind: 'plain', text: '$' },
        ...tokenizeTs(source.slice(index + 1, end)),
      );
      index = end;
      textStart = end;
    } else {
      index++;
    }
  }

  const end = Math.min(index + 1, source.length);
  if (isAngularTemplate) {
    tokens.push(
      { kind: 'string', text: '`' },
      ...tokenizeHtml(source.slice(start + 1, index)),
      { kind: 'string', text: source.slice(index, end) },
    );
  } else {
    tokens.push({ kind: 'string', text: source.slice(textStart, end) });
  }
  return { tokens, end };
}

function tokenizeTs(source: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const patterns: readonly (readonly [CodeTokenKind, RegExp])[] = [
    ['comment', TS_COMMENT],
    ['string', TS_STRING],
    ['decorator', TS_DECORATOR],
    ['number', TS_NUMBER],
  ];
  let index = 0;

  while (index < source.length) {
    if (source[index] === '`') {
      const literal = tokenizeTemplateLiteral(source, index);
      tokens.push(...literal.tokens);
      index = literal.end;
      continue;
    }

    let token: CodeToken | undefined;
    for (const [kind, pattern] of patterns) {
      const text = matchAt(pattern, source, index);
      if (text) {
        token = { kind, text };
        break;
      }
    }
    const name = token ? undefined : matchAt(TS_IDENTIFIER, source, index);
    if (name) {
      const kind = classifyIdentifier(
        name,
        source.slice(0, index),
        source.slice(index + name.length),
      );
      token = { kind, text: name };
    }
    token ??= { kind: 'plain', text: source[index] };
    tokens.push(token);
    index += token.text.length;
  }
  return tokens;
}

/** Atributos de `<tag ...>`; os vinculados (`[x]`, `(x)`, `*x`) têm código no valor. */
function tokenizeAttributes(source: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let isBound = false;
  let index = 0;

  while (index < source.length) {
    const value = matchAt(HTML_ATTRIBUTE_VALUE, source, index);
    const name = value ? undefined : matchAt(HTML_ATTRIBUTE, source, index);
    if (value && isBound && value.length > 1) {
      tokens.push(
        { kind: 'string', text: value[0] },
        ...tokenizeTs(value.slice(1, -1)),
        { kind: 'string', text: value.slice(-1) },
      );
    } else if (value) {
      tokens.push({ kind: 'string', text: value });
    } else if (name) {
      isBound = /^[[(*]/.test(name);
      tokens.push({ kind: 'attribute', text: name });
    } else {
      tokens.push({ kind: 'plain', text: source[index] });
    }
    index += (value ?? name ?? source[index]).length;
  }
  return tokens;
}

function tokenizeHtml(source: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let index = 0;

  while (index < source.length) {
    const comment = matchAt(HTML_COMMENT, source, index);
    if (comment) {
      tokens.push({ kind: 'comment', text: comment });
      index += comment.length;
      continue;
    }

    const tag = matchAt(HTML_TAG_NAME, source, index);
    if (tag) {
      const body = matchAt(HTML_TAG_BODY, source, index + tag.length)!;
      const closing = matchAt(HTML_TAG_END, source, index + tag.length + body.length) ?? '';
      tokens.push(
        { kind: 'tag', text: tag },
        ...tokenizeAttributes(body),
        { kind: 'tag', text: closing },
      );
      index += tag.length + body.length + closing.length;
      continue;
    }

    const controlFlow = matchAt(HTML_CONTROL_FLOW, source, index);
    if (controlFlow) {
      tokens.push({ kind: 'keyword', text: controlFlow });
      index += controlFlow.length;
      const gap = matchAt(/\s*/y, source, index)!.length;
      let end = index;
      if (controlFlow === '@let') {
        end = source.indexOf(';', index) + 1 || source.length;
      } else if (source[index + gap] === '(') {
        end = findBalancedEnd(source, index + gap, '(', ')');
      }
      tokens.push(...tokenizeTs(source.slice(index, end)));
      index = end;
      continue;
    }

    if (source.startsWith('{{', index)) {
      const close = source.indexOf('}}', index);
      const end = close === -1 ? source.length : close + 2;
      tokens.push(...tokenizeTs(source.slice(index, end)));
      index = end;
      continue;
    }

    tokens.push({ kind: 'plain', text: source[index] });
    index++;
  }
  return tokens;
}

/** Separa o código em partes por tipo. O texto das partes, junto, é sempre igual ao original. */
export function tokenizeCode(source: string, language: CodeLanguage = 'ts'): CodeToken[] {
  return mergeTokens(language === 'html' ? tokenizeHtml(source) : tokenizeTs(source));
}

/** Igual a `tokenizeCode`, com uma lista por linha (comentários e crases podem ocupar várias). */
export function tokenizeCodeLines(source: string, language: CodeLanguage = 'ts'): CodeToken[][] {
  const lines: CodeToken[][] = [[]];
  for (const { kind, text } of tokenizeCode(source, language)) {
    text.split('\n').forEach((part, index) => {
      if (index > 0) {
        lines.push([]);
      }
      if (part) {
        lines.at(-1)!.push({ kind, text: part });
      }
    });
  }
  return lines;
}
