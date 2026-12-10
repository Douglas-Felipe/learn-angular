import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SeoFaq } from './seo-faq';

describe('SeoFaq', () => {
  let fixture: ComponentFixture<SeoFaq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SeoFaq] }).compileComponents();
    fixture = TestBed.createComponent(SeoFaq);
    fixture.componentRef.setInput('items', [
      { question: 'Pergunta 1?', answer: 'Resposta 1.' },
      { question: 'Pergunta 2?', answer: 'Resposta 2.' },
    ]);
    fixture.detectChanges();
  });

  it('should render a heading and one article per question', () => {
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelector('h2')?.textContent?.trim()).toBe('Perguntas frequentes');
    const articles = el.querySelectorAll('article');
    expect(articles).toHaveLength(2);
    expect(articles[0].querySelector('h3')?.textContent?.trim()).toBe('Pergunta 1?');
    expect(articles[1].querySelector('p')?.textContent?.trim()).toBe('Resposta 2.');
  });
});
