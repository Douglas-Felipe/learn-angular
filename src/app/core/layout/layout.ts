import { afterRenderEffect, Component, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { injectActiveRouteData } from '@routing';
import { SeoFaq } from '../../shared/components/seo-faq/seo-faq';
import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';

@Component({
  imports: [Header, Sidebar, SeoFaq],
  selector: 'app-layout',
  templateUrl: './layout.html',
  host: {
    '(document:keydown.escape)': 'isMenuOpen.set(false)',
    '(window:resize)': 'onResize()',
  },
})
export class Layout {
  protected readonly currentRoute = injectActiveRouteData();
  /** Gaveta de navegação, usada só abaixo do breakpoint `xl`. */
  protected readonly isMenuOpen = signal(false);
  /** Basta atualizar no resize: o menu só pode ser recolhido quando já está no desktop. */
  protected readonly isDesktop = signal(true);

  constructor() {
    const hostElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    inject(Router)
      .events.pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        this.isMenuOpen.set(false);
        const container = hostElement.querySelector<HTMLElement>('[data-layout-scroll]');
        if (container) {
          container.scrollTop = 0;
        }
      });

    let wasOpen = false;
    afterRenderEffect(() => {
      const isOpen = this.isMenuOpen();
      if (isOpen === wasOpen) return;
      wasOpen = isOpen;
      hostElement
        .querySelector<HTMLElement>(isOpen ? '[data-menu-close]' : '[data-menu-open]')
        ?.focus();
    });
  }

  /** Mudanças só de altura (como o teclado virtual sumindo) não podem fechar a gaveta. */
  protected onResize(): void {
    // Mesmo valor do breakpoint `xl` do Tailwind.
    const isDesktop = window.matchMedia('(min-width: 80rem)').matches;
    this.isDesktop.set(isDesktop);
    if (isDesktop) {
      this.isMenuOpen.set(false);
    }
  }
}
