import { Component } from '@angular/core';
import { CodeCases } from '../../components/code-cases/code-cases';
import { EqualityDemo } from '../../components/equality-demo/equality-demo';
import { ReactivityWorkbench } from '../../components/reactivity-workbench/reactivity-workbench';
import { SearchFilterDemo } from '../../components/search-filter-demo/search-filter-demo';
import { SizePickerDemo } from '../../components/size-picker-demo/size-picker-demo';
import { SIGNALS_DAILY_CASES, SIGNALS_MISTAKES } from '../../data/signals-guide.data';

@Component({
  imports: [CodeCases, EqualityDemo, ReactivityWorkbench, SearchFilterDemo, SizePickerDemo],
  selector: 'app-signals-guide',
  templateUrl: './signals-guide.html',
})
export class SignalsGuide {
  protected readonly dailyCases = SIGNALS_DAILY_CASES;
  protected readonly mistakes = SIGNALS_MISTAKES;
}
