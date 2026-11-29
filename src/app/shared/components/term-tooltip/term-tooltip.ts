import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-term-tooltip',
  templateUrl: './term-tooltip.html',
})
export class TermTooltip {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();

  protected readonly isOpen = signal(false);

  protected open(): void {
    this.isOpen.set(true);
  }

  protected close(): void {
    this.isOpen.set(false);
  }

  protected toggle(): void {
    this.isOpen.update((open) => !open);
  }
}
