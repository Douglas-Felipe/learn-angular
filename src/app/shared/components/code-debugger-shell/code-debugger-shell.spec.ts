import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CodeDebuggerShell } from './code-debugger-shell';
import { CODE_TOKEN_CLASSES } from './code-debugger-shell-visual.config';
import { DebuggerCodeBlockView } from './code-debugger-shell.interface';

@Component({
  imports: [CodeDebuggerShell],
  template: `
    <app-code-debugger-shell
      ariaLabel="Debugger de Teste"
      fileName="sample.component.ts"
      breakpointLabel="init()"
      breakpointBadgeClasses="border-ng-info text-ng-info"
      breakpointDotClass="bg-ng-info"
      [blocks]="blocks()"
      classHeader="export class SampleComponent &#123;"
    >
      <button debuggerHeaderActions type="button">Tab</button>
    </app-code-debugger-shell>
  `,
})
class TestShellHost {
  readonly blocks = signal<readonly DebuggerCodeBlockView[]>([
    {
      id: 'first',
      signature: 'firstHook()',
      descriptionComment: '// first comment',
      exampleLine: 'firstCall();',
      isActive: true,
      activeClasses: 'border-ng-info bg-ng-info/15',
      activeTextClass: 'text-ng-info',
      debugLine: 'active debug output',
    },
    {
      id: 'second',
      signature: 'secondHook(() =>',
      descriptionComment: '// second comment',
      exampleLine: 'secondCall();',
      closingBrace: '});',
      isActive: false,
      activeClasses: 'border-ng-success',
      activeTextClass: 'text-ng-success',
      debugLine: 'hidden debug output',
    },
  ]);
}

const classOf = (root: HTMLElement, text: string): string | undefined =>
  Array.from(root.querySelectorAll('span')).find(
    (span) => !span.children.length && span.textContent === text,
  )?.className;

describe('CodeDebuggerShell', () => {
  let fixture: ComponentFixture<TestShellHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestShellHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestShellHost);
    fixture.detectChanges();
  });

  it('should render header chrome, projected slots, active debug line, and closing braces', () => {
    const el = fixture.nativeElement as HTMLElement;
    const section = el.querySelector('section');
    expect(section?.getAttribute('aria-label')).toBe('Debugger de Teste');
    expect(el.textContent).toContain('sample.component.ts');
    expect(el.textContent).toContain('Breakpoint: init()');
    expect(el.textContent).toContain('Tab');
    expect(el.textContent).toContain('export class SampleComponent {');

    const tsBadge = Array.from(el.querySelectorAll('span')).find(
      (span) => span.textContent?.trim() === 'TS'
    );
    expect(tsBadge?.className).toContain('border-cyan-500/30');
    expect(tsBadge?.className).toContain('bg-cyan-100');
    expect(tsBadge?.className).toContain('text-cyan-800');
    expect(tsBadge?.className).toContain('dark:border-cyan-400/50');
    expect(tsBadge?.className).toContain('dark:bg-cyan-950/50');
    expect(tsBadge?.className).toContain('dark:text-cyan-300');

    const firstBlock = el.querySelector('[data-phase-block="first"]') as HTMLElement;
    expect(firstBlock.className).toContain('border-ng-info');
    expect(firstBlock.textContent).toContain('// [DEBUG] active debug output');
    expect(firstBlock.textContent).toContain('}');

    const secondBlock = el.querySelector('[data-phase-block="second"]') as HTMLElement;
    expect(secondBlock.className).toContain('opacity-45');
    expect(secondBlock.textContent).not.toContain('hidden debug output');
    expect(secondBlock.textContent).toContain('});');
  });

  it('should omit debug line when active block has no debugLine', () => {
    fixture.componentInstance.blocks.set([
      {
        id: 'only',
        signature: 'onlyHook()',
        descriptionComment: '// comment',
        exampleLine: 'call();',
        isActive: true,
        activeClasses: 'border-ng-info',
        activeTextClass: 'text-ng-info',
      },
    ]);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).not.toContain('// [DEBUG]');
  });

  it('should omit block braces when omitBraces is true and hide class closing brace when showClassClosingBrace is false', () => {
    @Component({
      imports: [CodeDebuggerShell],
      template: `
        <app-code-debugger-shell
          ariaLabel="Shell Sem Chaves"
          fileName="snippet.ts"
          breakpointLabel="step"
          breakpointBadgeClasses="border-ng-info text-ng-info"
          breakpointDotClass="bg-ng-info"
          [blocks]="blocks()"
          [showClassClosingBrace]="false"
          classHeader="// Header"
        />
      `,
    })
    class NoBracesHost {
      readonly blocks = signal<readonly DebuggerCodeBlockView[]>([
        {
          id: 'field',
          signature: 'private readonly svc = inject(Svc);',
          descriptionComment: '// comment',
          exampleLine: 'readonly val = this.svc.value;',
          omitBraces: true,
          isActive: true,
          activeClasses: 'border-ng-info',
          activeTextClass: 'text-ng-info',
        },
      ]);
    }

    const hostFixture = TestBed.createComponent(NoBracesHost);
    hostFixture.detectChanges();

    const hostEl = hostFixture.nativeElement as HTMLElement;
    const block = hostEl.querySelector('[data-phase-block="field"]') as HTMLElement;
    expect(block.textContent).toContain('private readonly svc = inject(Svc);');
    expect(block.textContent).not.toContain('{');
    expect(block.textContent).not.toContain('}');
    expect(hostEl.textContent).not.toContain('}');

    // Default showClassClosingBrace is true on TestShellHost
    const defaultEl = fixture.nativeElement as HTMLElement;
    expect(defaultEl.querySelector('section > div:last-child > div:last-child')?.textContent?.trim()).toBe('}');
  });

  it('should render a static snippet with comments, highlight, and language, without breakpoint', () => {
    const snippetFixture = TestBed.createComponent(CodeDebuggerShell);
    snippetFixture.componentRef.setInput('ariaLabel', 'Trecho');
    snippetFixture.componentRef.setInput('fileName', 'menu.ts');
    snippetFixture.componentRef.setInput('code', "// topo\nabrir('http://x'); // clique\n");
    snippetFixture.componentRef.setInput('highlightedLine', 2);
    snippetFixture.detectChanges();

    const el = snippetFixture.nativeElement as HTMLElement;
    const lines = Array.from(el.querySelectorAll('pre code > span'));
    expect(lines.map((line) => Array.from(line.children).map((part) => part.textContent))).toEqual([
      ['// topo'],
      ['abrir', '(', "'http://x'", '); ', '// clique'],
      [],
    ]);
    expect(lines.map((line) => line.classList.contains('border-ng-purple'))).toEqual([
      false,
      true,
      false,
    ]);
    expect(el.textContent).toContain('TS');
    expect(el.textContent).not.toContain('Breakpoint');
    expect(el.textContent).not.toContain('}');

    snippetFixture.componentRef.setInput('fileName', 'menu.html');
    snippetFixture.componentRef.setInput('code', '<p>Olá</p>');
    snippetFixture.detectChanges();
    expect(el.textContent).toContain('HTML');
    expect(classOf(el, '<p>')).toBe(CODE_TOKEN_CLASSES.tag);
  });

  it('should color the class header and every line of a block, keeping the exact text', () => {
    const el = fixture.nativeElement as HTMLElement;
    const header = el.querySelector('[data-class-header]') as HTMLElement;
    expect(header.textContent).toBe('export class SampleComponent {');
    expect(classOf(header, 'export')).toBe(CODE_TOKEN_CLASSES.keyword);
    expect(classOf(header, 'SampleComponent')).toContain('text-cyan-800');

    const block = el.querySelector('[data-phase-block="second"]') as HTMLElement;
    expect(classOf(block, 'secondHook')).toBe(CODE_TOKEN_CLASSES.function);
    expect(classOf(block, '// second comment')).toBe(CODE_TOKEN_CLASSES.comment);
    expect(classOf(block, 'secondCall')).toBe(CODE_TOKEN_CLASSES.function);
    expect(classOf(block, '});')).toBe(CODE_TOKEN_CLASSES.plain);
  });
});
