import { Component } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { DI_MODIFIER_COMBINATIONS, DI_MODIFIER_GUIDE_CARDS } from '../../data/di-summary.data';
import { DI_ACCENT_BADGE_CLASSES } from '../../data/di-visual.config';

@Component({
  selector: 'app-di-modifiers-guide',
  imports: [CodeDebuggerShell],
  templateUrl: './di-modifiers-guide.html',
  host: {
    class: 'block'
  }
})
export class DiModifiersGuide {
  protected readonly modifierGuideCards = DI_MODIFIER_GUIDE_CARDS;
  protected readonly modifierCombinations = DI_MODIFIER_COMBINATIONS;
  protected readonly accentBadgeClasses = DI_ACCENT_BADGE_CLASSES;
}
