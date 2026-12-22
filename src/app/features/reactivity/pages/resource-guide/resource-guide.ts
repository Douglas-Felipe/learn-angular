import { Component } from '@angular/core';
import { CodeCases } from '../../components/code-cases/code-cases';
import { RaceDemo } from '../../components/race-demo/race-demo';
import { ResourceWorkbench } from '../../components/resource-workbench/resource-workbench';
import { RESOURCE_DAILY_CASES, RESOURCE_MISTAKES } from '../../data/resource-guide.data';

@Component({
  imports: [CodeCases, RaceDemo, ResourceWorkbench],
  selector: 'app-resource-guide',
  templateUrl: './resource-guide.html',
})
export class ResourceGuide {
  protected readonly dailyCases = RESOURCE_DAILY_CASES;
  protected readonly mistakes = RESOURCE_MISTAKES;
}
