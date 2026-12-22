import { CodeLanguage, tokenizeCode, tokenizeCodeLines } from './code-tokenizer.util';

/** Partes com cor, no formato `tipo:texto`. */
const colored = (source: string, language?: CodeLanguage): string[] =>
  tokenizeCode(source, language)
    .filter(({ kind }) => kind !== 'plain')
    .map(({ kind, text }) => `${kind}:${text}`);

describe('tokenizeCode (ts)', () => {
  it('should tell keywords, types, functions, properties and variables apart', () => {
    expect(colored('private readonly cart = inject<Cart>(CartService);')).toEqual([
      'keyword:private',
      'keyword:readonly',
      'variable:cart',
      'function:inject',
      'type:Cart',
      'type:CartService',
    ]);
    expect(colored('this.cart.total(item.price)')).toEqual([
      'keyword:this',
      'property:cart',
      'function:total',
      'variable:item',
      'property:price',
    ]);
    expect(colored('({ ...u, nome: valor })')).toEqual([
      'variable:u',
      'property:nome',
      'variable:valor',
    ]);
  });

  it('should treat members as members even when named like keywords or types', () => {
    expect(colored('a.default; b.string; c.delete()')).toEqual([
      'variable:a',
      'property:default',
      'variable:b',
      'property:string',
      'variable:c',
      'function:delete',
    ]);
  });

  it('should color decorators, primitive types, constants, generics and accented names', () => {
    expect(colored('@Service() x: string = API_URL as T; ɵɵtext(); ação')).toEqual([
      'decorator:@Service',
      'variable:x',
      'type:string',
      'variable:API_URL',
      'keyword:as',
      'type:T',
      'function:ɵɵtext',
      'variable:ação',
    ]);
  });

  it('should treat a declared function as function even in PascalCase', () => {
    expect(colored('function Card_Template(ctx)')).toEqual([
      'keyword:function',
      'function:Card_Template',
      'variable:ctx',
    ]);
  });

  it('should not see comments inside strings nor strings inside comments', () => {
    expect(colored("abrir('http://x\\'y'); // it's 1")).toEqual([
      'function:abrir',
      "string:'http://x\\'y'",
      "comment:// it's 1",
    ]);
    expect(colored('/* a\nb */ 1.5 "z"')).toEqual(['comment:/* a\nb */', 'number:1.5', 'string:"z"']);
  });

  it('should color expressions inside template literals', () => {
    expect(colored('`a ${f({ b: 1 })} \\` c`;')).toEqual([
      'string:`a ',
      'function:f',
      'property:b',
      'number:1',
      'string: \\` c`',
    ]);
  });

  it('should color an Angular inline template as HTML', () => {
    expect(colored('template: `<p>{{ nome() }}</p>`')).toEqual([
      'variable:template',
      'string:`',
      'tag:<p>',
      'function:nome',
      'tag:</p>',
      'string:`',
    ]);
  });
});

describe('tokenizeCode (html)', () => {
  it('should color tags, attributes, bindings and comments', () => {
    expect(colored('<a class="x > y" (click)="abrir(1)" hidden /> <!-- fim -->', 'html')).toEqual([
      'tag:<a',
      'attribute:class',
      'string:"x > y"',
      'attribute:(click)',
      'string:"',
      'function:abrir',
      'number:1',
      'string:"',
      'attribute:hidden',
      'tag:/>',
      'comment:<!-- fim -->',
    ]);
  });

  it('should color control flow, @let and interpolation, leaving text plain', () => {
    const source = '@if (user.hasValue()) { Olá, {{ user.name }} } @else if (x) {} @let a = 1; fim';
    expect(colored(source, 'html')).toEqual([
      'keyword:@if',
      'variable:user',
      'function:hasValue',
      'variable:user',
      'property:name',
      'keyword:@else if',
      'variable:x',
      'keyword:@let',
      'variable:a',
      'number:1',
    ]);
  });
});

describe('tokenizeCode: texto preservado', () => {
  it.each([
    '',
    "'aberta",
    '`aberta ${x',
    '`fim\\',
    '/* aberto',
    '<a href="x',
    '<a b=\'c" d>',
    '<p',
    '{{ x',
    '@if (x',
    '@let x',
    '<!-- x',
    'a < b && c > d',
    '•\n\n  €',
  ])('should never change the source: %j', (source) => {
    for (const language of ['ts', 'html'] as const) {
      const text = tokenizeCode(source, language)
        .map((token) => token.text)
        .join('');
      expect(text).toBe(source);
    }
  });
});

describe('tokenizeCodeLines', () => {
  it('should split multi-line tokens and keep blank lines', () => {
    expect(tokenizeCodeLines('/* a\nb */\n\nx')).toEqual([
      [{ kind: 'comment', text: '/* a' }],
      [{ kind: 'comment', text: 'b */' }],
      [],
      [{ kind: 'variable', text: 'x' }],
    ]);
    expect(tokenizeCodeLines('<p>', 'html')).toEqual([[{ kind: 'tag', text: '<p>' }]]);
  });
});
