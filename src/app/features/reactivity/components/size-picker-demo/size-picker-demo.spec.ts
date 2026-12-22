import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SizePickerDemo } from './size-picker-demo';

describe('SizePickerDemo', () => {
  let fixture: ComponentFixture<SizePickerDemo>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SizePickerDemo);
    fixture.detectChanges();
  });

  const query = (selector: string): HTMLElement =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector)!;
  const click = (selector: string): void => {
    query(selector).click();
    fixture.detectChanges();
  };
  const order = (panel: string): string =>
    query(`[data-size-panel="${panel}"] [data-testid="size-order"]`).textContent!;

  it('should keep an invalid size with signal and fix it with linkedSignal', () => {
    click('[data-product="Tênis"]');

    expect(order('signal')).toContain('Tênis, tamanho P');
    expect(order('signal')).toContain('não existe');
    expect(order('linked')).toContain('Tênis, tamanho 38');
    expect(order('linked')).toContain('Esse tamanho existe');
  });

  it('should keep the chosen size when the new product also has it', () => {
    click('[data-size-panel="linked"] [data-size="G"]');
    expect(order('linked')).toContain('Camiseta, tamanho G');

    click('[data-product="Moletom"]');
    expect(order('linked')).toContain('Moletom, tamanho G');
  });
});
