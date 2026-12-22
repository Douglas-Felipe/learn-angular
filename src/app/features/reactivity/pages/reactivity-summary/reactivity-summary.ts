import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  REACTIVITY_CHOICES,
  REACTIVITY_CONCEPTS,
  REACTIVITY_FLOW,
} from '../../data/reactivity-summary.data';
import { ACCENT_THEME } from '../../data/reactivity-visual.config';

@Component({
  imports: [CodeDebuggerShell, RouterLink],
  selector: 'app-reactivity-summary',
  templateUrl: './reactivity-summary.html',
})
export class ReactivitySummary {
  protected readonly concepts = REACTIVITY_CONCEPTS;
  protected readonly flow = REACTIVITY_FLOW;
  protected readonly choices = REACTIVITY_CHOICES;
  protected readonly theme = ACCENT_THEME;
}
