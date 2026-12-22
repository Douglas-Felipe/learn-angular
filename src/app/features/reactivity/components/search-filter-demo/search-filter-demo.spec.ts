import { TestBed } from '@angular/core/testing';
import { SearchFilterDemo } from './search-filter-demo';

describe('SearchFilterDemo', () => {
  it('should filter the list ignoring case', () => {
    const fixture = TestBed.createComponent(SearchFilterDemo);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector<HTMLInputElement>('[data-testid="filter-input"]')!;
    const type = (value: string): string[] => {
      input.value = value;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      return [...root.querySelectorAll('[data-testid="filter-result"]')].map((item) =>
        item.textContent!.trim(),
      );
    };

    expect(root.querySelectorAll('[data-testid="filter-result"]')).toHaveLength(5);
    expect(type('BRANC')).toEqual(['Camiseta branca', 'Tênis branco']);
    expect(root.querySelector('[data-testid="filter-count"]')!.textContent).toContain('2 de 5');
    expect(type('xyz')).toEqual([]);
    expect(root.textContent).toContain('Nenhum produto encontrado');
  });
});
