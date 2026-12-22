import { Component, linkedSignal, signal } from '@angular/core';
import { CodeDebuggerShell } from '../../../../shared/components/code-debugger-shell/code-debugger-shell';
import {
  SCENARIO_BUTTON_BASE_CLASS,
  SCENARIO_BUTTON_STATE_CLASSES,
} from '../../data/reactivity-visual.config';
import { SHOP_PRODUCTS, SIZE_LINKED_CODE, SIZE_SIGNAL_CODE } from '../../data/signals-guide.data';
import { ShopProduct } from '../../interfaces/reactivity-guide.interface';

@Component({
  imports: [CodeDebuggerShell],
  selector: 'app-size-picker-demo',
  templateUrl: './size-picker-demo.html',
  host: { class: 'block' },
})
export class SizePickerDemo {
  protected readonly products = SHOP_PRODUCTS;
  protected readonly product = signal(SHOP_PRODUCTS[0]);

  protected readonly panels = [
    {
      id: 'signal',
      title: 'Com signal comum',
      code: SIZE_SIGNAL_CODE,
      size: signal(SHOP_PRODUCTS[0].sizes[0]),
    },
    {
      id: 'linked',
      title: 'Com linkedSignal',
      code: SIZE_LINKED_CODE,
      size: linkedSignal<ShopProduct, string>({
        source: this.product,
        computation: ({ sizes }, previous) =>
          sizes.find((size) => size === previous?.value) ?? sizes[0],
      }),
    },
  ];

  protected buttonClass(isActive: boolean): string {
    return SCENARIO_BUTTON_BASE_CLASS + SCENARIO_BUTTON_STATE_CLASSES[isActive ? 'active' : 'idle'];
  }
}
