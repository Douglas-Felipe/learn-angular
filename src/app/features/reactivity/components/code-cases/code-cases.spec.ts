import { TestBed } from '@angular/core/testing';
import { CodeCases } from './code-cases';

describe('CodeCases', () => {
  it('should show the wrong version only when there is one', () => {
    const fixture = TestBed.createComponent(CodeCases);
    fixture.componentRef.setInput('heading', 'Usos');
    fixture.componentRef.setInput('intro', 'Intro');
    fixture.componentRef.setInput('cases', [
      { title: 'Uso', description: 'd', fileName: 'a.ts', right: 'certo()' },
      { title: 'Confusão', description: 'd', fileName: 'a.ts', wrong: 'errado()', right: 'certo()' },
    ]);
    fixture.detectChanges();

    const [daily, mistake] = (fixture.nativeElement as HTMLElement).querySelectorAll(
      '[data-testid="code-case"]',
    );
    expect(daily.querySelectorAll('pre')).toHaveLength(1);
    expect(daily.textContent).not.toContain('Evite');
    expect([...mistake.querySelectorAll('pre')].map((pre) => pre.textContent)).toEqual([
      'errado()',
      'certo()',
    ]);
    expect(mistake.textContent).toContain('Evite');
  });
});
