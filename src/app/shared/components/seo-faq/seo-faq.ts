import { Component, input } from '@angular/core';
import { SeoFaqItem } from '../../../core/seo/interfaces/seo.interface';

@Component({
  selector: 'app-seo-faq',
  templateUrl: './seo-faq.html',
})
export class SeoFaq {
  readonly items = input.required<readonly SeoFaqItem[]>();
}
