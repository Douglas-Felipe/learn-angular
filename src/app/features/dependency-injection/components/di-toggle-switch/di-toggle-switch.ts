import { Component, input } from '@angular/core';
import { DI_SWITCH_THUMB_CLASSES, DI_SWITCH_TRACK_CLASSES } from '../../data/di-visual.config';

@Component({
  selector: 'app-di-toggle-switch',
  template: `
    <span
      aria-hidden="true"
      [attr.data-switch-state]="checked() ? 'on' : 'off'"
      [class]="
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 transition-colors duration-200 ' +
        trackClasses[checked() ? 'on' : 'off']
      "
    >
      <span
        [class]="
          'block rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none ' +
          thumbClasses[checked() ? 'on' : 'off']
        "
      ></span>
    </span>
  `,
})
export class DiToggleSwitch {
  readonly checked = input.required<boolean>();

  protected readonly trackClasses = DI_SWITCH_TRACK_CLASSES;
  protected readonly thumbClasses = DI_SWITCH_THUMB_CLASSES;
}
