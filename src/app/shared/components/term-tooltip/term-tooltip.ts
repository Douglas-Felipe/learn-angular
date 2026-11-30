import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-term-tooltip',
  templateUrl: './term-tooltip.html',
})
export class TermTooltip {
  private static nextId = 0;

  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();

  protected readonly tooltipId = `term-tooltip-${++TermTooltip.nextId}`;

  private readonly isHovered = signal(false);
  private readonly isFocused = signal(false);
  private readonly isPinned = signal(false);

  protected readonly isOpen = computed(
    () => this.isHovered() || this.isFocused() || this.isPinned()
  );

  protected openHover(): void {
    this.isHovered.set(true);
  }

  protected closeHover(): void {
    this.isHovered.set(false);
  }

  protected openFocus(): void {
    this.isFocused.set(true);
  }

  protected closeFocus(): void {
    this.isFocused.set(false);
    this.isPinned.set(false);
  }

  protected togglePin(): void {
    this.isPinned.update((pinned) => !pinned);
  }

  protected closeAll(): void {
    this.isHovered.set(false);
    this.isFocused.set(false);
    this.isPinned.set(false);
  }
}
