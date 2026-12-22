import { Component, computed, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import { FILTER_CODE, FILTER_PRODUCTS } from '../../data/signals-guide.data';

@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-search-filter-demo',
  templateUrl: './search-filter-demo.html',
  host: { class: 'block' },
})
export class SearchFilterDemo {
  protected readonly code = FILTER_CODE;
  protected readonly total = FILTER_PRODUCTS.length;

  protected readonly search = signal('');
  protected readonly results = computed(() =>
    FILTER_PRODUCTS.filter((name) => name.toLowerCase().includes(this.search().toLowerCase())),
  );
}
