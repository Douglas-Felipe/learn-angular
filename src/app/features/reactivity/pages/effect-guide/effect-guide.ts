import { Component } from '@angular/core';
import { CodeCases } from '../../components/code-cases/code-cases';
import { DraftDemo } from '../../components/draft-demo/draft-demo';
import { UntrackedDemo } from '../../components/untracked-demo/untracked-demo';
import { EFFECT_DAILY_CASES, EFFECT_MISTAKES } from '../../data/effect-guide.data';

@Component({
  imports: [CodeCases, DraftDemo, UntrackedDemo],
  selector: 'app-effect-guide',
  templateUrl: './effect-guide.html',
})
export class EffectGuide {
  protected readonly dailyCases = EFFECT_DAILY_CASES;
  protected readonly mistakes = EFFECT_MISTAKES;
}
