import { TreeShakeBranch, TreeShakeNodeDefinition, TreeShakeNodeId } from '../interfaces/rendering.interface';

export const TREE_SHAKE_ROOT_ID: TreeShakeNodeId = 'app-root';

export const TREE_SHAKE_BRANCHES: readonly TreeShakeBranch[] = [
  {
    branchId: 'header-bar',
    leafIds: ['ng-form-dir', 'legacy-modal'],
  },
  {
    branchId: 'counter-card',
    leafIds: ['unused-date-pipe', 'chart-widget'],
  },
];

export const METRIC_TWEEN_STEPS = 20;
export const METRIC_TWEEN_TICK_MS = 30;
export const TREE_SHAKE_DURATION_MS = 480;

export const TREE_SHAKE_NODES: readonly TreeShakeNodeDefinition[] = [
  {
    id: 'app-root',
    name: 'AppRootComponent',
    selector: '<app-root>',
    category: 'component',
    parentId: null,
    defaultUsed: true,
    bundleKb: 24,
    memoryMb: 1.8,
    instructions: ['ɵɵdefineComponent', 'ɵɵelementStart', 'ɵɵtextInterpolate'],
    summary: 'Raiz da aplicação — sempre incluída como entry point do bundle.',
  },
  {
    id: 'header-bar',
    name: 'HeaderBarComponent',
    selector: '<app-header-bar>',
    category: 'component',
    parentId: 'app-root',
    defaultUsed: true,
    bundleKb: 18,
    memoryMb: 1.1,
    instructions: ['ɵɵelement', 'ɵɵproperty', 'ɵɵlistener'],
    summary: 'Galho ativo no template principal.',
  },
  {
    id: 'counter-card',
    name: 'CounterCardComponent',
    selector: '<app-counter-card>',
    category: 'component',
    parentId: 'app-root',
    defaultUsed: true,
    bundleKb: 22,
    memoryMb: 1.4,
    instructions: ['ɵɵconditional', 'ɵɵtextInterpolate1'],
    summary: 'Galho ativo com Signals e @if na tela.',
  },
  {
    id: 'ng-form-dir',
    name: 'TooltipLegacyDirective',
    selector: '[appTooltipLegacy]',
    category: 'directive',
    parentId: 'header-bar',
    defaultUsed: false,
    bundleKb: 19,
    memoryMb: 1.2,
    instructions: ['ɵɵdefineDirective', 'ɵɵhostProperty'],
    summary: 'Folha importada no módulo do cabeçalho, mas sem uso no template.',
  },
  {
    id: 'legacy-modal',
    name: 'LegacyModalComponent',
    selector: '<app-legacy-modal>',
    category: 'component',
    parentId: 'header-bar',
    defaultUsed: false,
    bundleKb: 46,
    memoryMb: 3.2,
    instructions: ['ɵɵi18n', 'ɵɵpipe', 'ɵɵtemplate'],
    summary: 'Folha ligada ao cabeçalho antigo, porém nunca renderizada na tela.',
  },
  {
    id: 'unused-date-pipe',
    name: 'FancyDatePipe',
    selector: '| fancyDate',
    category: 'pipe',
    parentId: 'counter-card',
    defaultUsed: true,
    bundleKb: 28,
    memoryMb: 1.6,
    instructions: ['ɵɵpipe', 'ɵɵpipeBind1'],
    summary: 'Folha em uso no template do card — permanece firme após a poda.',
  },
  {
    id: 'chart-widget',
    name: 'HeavyChartWidget',
    selector: '<app-heavy-chart>',
    category: 'component',
    parentId: 'counter-card',
    defaultUsed: false,
    bundleKb: 68,
    memoryMb: 4.5,
    instructions: ['ɵɵcanvasBridge', 'ɵɵafterNextRender'],
    summary: 'Folha pesada importada no card, mas fora do template ativo.',
  },
];
