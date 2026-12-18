# Graph Report - nova-tela-reatividade-12b53d  (2026-12-18)

## Corpus Check
- 180 files · ~68,097 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .ico 1, .xml 1)

## Summary
- 1067 nodes · 2259 edges · 56 communities (46 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.92)
- Token cost: 112,283 input · 0 output

## Community Hubs (Navigation)
- Lifecycle Debugger & Demo Card
- Home, Roadmap & Route Paths
- Angular CLI Workspace Config
- GitHub Deploy Workflow
- Tree-Shaking Lab
- DI Decorators & Modifiers Guide
- DI Lookup Simulation & Tree Data
- Reactivity Graph Data & Tests
- GitHub CI Workflow
- Rendering Summary & Glossary
- Change Detection Simulation Logic
- Change Detection Workbench & Tree
- Package DevDependencies & Tooling
- DI Tree Diagram & Toggles
- Sidebar Navigation & Design System
- Page Templates & DI Concepts
- Stryker Mutation Testing Config
- Reactivity Graph & Workbench UI
- Ivy Cycle Data & Browser Paint
- Core Layout & Angular Imports
- Change Detection Routes & Summary
- DI Tree Workbench Controller
- DI Runtime Contract Tests
- Reactivity Workbench & Step Playback
- Route Data & SEO Metadata
- Ivy Cycle Workbench Controller
- Change Detection Types & Visual Config
- App Routes & SEO FAQ
- Angular Core Runtime Dependencies
- App Bootstrap & SSR Config
- SEO Site Config & Title Strategy
- Change Detection Workbench Controller
- Reactivity Simulation Engine
- SEO Service & Utilities
- Ivy Workbench Visual Config
- Shared Step Playback Utility
- NPM Scripts & CLI Commands
- Component Tree Visualization
- Shared Term Tooltip Component
- Rendering Routes & SEO
- Shared Code Debugger Shell
- Vite Angular Plugin & Stryker Vitest
- DI Parent Provider Diagram
- Vitest & Life-Cycle Test Helpers
- Shared Stepper Pill Classes
- OnPush Simulation Builders & Types
- Dependency Injection Routes & SEO
- Accessibility & Shared Primitives Rules
- Prerender SEO & Crawler Policy
- Reactivity Glossary
- Angular v22 Signals & Input Rules
- Angular Compiler CLI Dependency
- Stryker TypeScript Checker
- Node Type Definitions
- Reactivity Runtime Contract Helper

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 67 edges
2. `@angular/router` - 26 edges
3. `ReactivityWorkbench Template (reactivity-workbench.html)` - 23 edges
4. `DiTreeWorkbench` - 20 edges
5. `SeoMetadata` - 17 edges
6. `IvyCycleWorkbench` - 17 edges
7. `TermTooltip` - 17 edges
8. `TreeNodeId` - 16 edges
9. `buildReactivitySteps()` - 16 edges
10. `CdWorkbench` - 15 edges

## Surprising Connections (you probably didn't know these)
- `LinkedIn Plain-Text Formatting Rules` --references--> `SITE_URL`  [EXTRACTED]
  .claude/skills/linkedin-post/SKILL.md → src/app/core/seo/data/seo-site.config.ts
- `Module 05: Reactivity Graph (/reactivity)` --conceptually_related_to--> `REACTIVITY_PATH`  [INFERRED]
  README.md → src/app/core/routing/constants/route-paths.constant.ts
- `Module 05: Reactivity Graph (/reactivity)` --conceptually_related_to--> `ReactivityWorkbench`  [INFERRED]
  README.md → src/app/features/reactivity/components/reactivity-workbench/reactivity-workbench.ts
- `SSG Prerender & Route Metadata SEO Architecture` --references--> `SeoFaq`  [EXTRACTED]
  README.md → src/app/shared/components/seo-faq/seo-faq.ts
- `SSG Prerender & Route Metadata SEO Architecture` --references--> `SeoService`  [EXTRACTED]
  README.md → src/app/core/seo/seo.service.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Application Layout Shell Composition** — src_app_app_template, src_app_core_layout_layout_template, src_app_core_layout_components_sidebar_sidebar_template, src_app_core_layout_components_header_header_template, src_app_shared_components_seo_faq_seo_faq_template [EXTRACTED 1.00]
- **Interactive Hierarchical Tree Diagrams (DI, Lifecycle, Tree Shaking)** — src_app_features_dependency_injection_components_di_tree_diagram_di_tree_diagram_template, src_app_features_life_cycle_components_dom_tree_dom_tree_template, src_app_features_rendering_components_tree_shaking_lab_tree_shaking_lab_template [INFERRED 0.75]
- **Interactive Step-by-Step Playback & Code Debugger Workbenches** — src_app_features_dependency_injection_components_di_tree_workbench_di_tree_workbench_template, src_app_features_rendering_components_ivy_cycle_workbench_ivy_cycle_workbench_template, src_app_features_life_cycle_life_cycle_template [INFERRED 0.85]
- **Change Detection Laboratory UI** — src_app_features_change_detection_components_cd_workbench_cd_workbench_template, src_app_features_change_detection_components_component_tree_component_tree_template, src_app_features_change_detection_pages_cd_summary_cd_summary_template, readme_module_change_detection [INFERRED 0.95]
- **Reactivity Graph Laboratory UI** — src_app_features_reactivity_components_reactivity_workbench_reactivity_workbench_template, src_app_features_reactivity_components_reactivity_graph_reactivity_graph_template, src_app_features_reactivity_components_reactivity_workbench_reactivity_workbench_push_pull_propagation, readme_module_reactivity [INFERRED 0.95]
- **Available Learning Modules (01-05)** — readme_module_lifecycle, readme_module_change_detection, readme_module_rendering, readme_module_di, readme_module_reactivity [EXTRACTED 1.00]

## Communities (56 total, 10 thin omitted)

### Community 0 - "Lifecycle Debugger & Demo Card"
Cohesion: 0.07
Nodes (35): CodeDebugger, DemoCard, DomTree, el(), nodeBtn(), text(), DomStageSummary, HookNodeMeta (+27 more)

### Community 1 - "Home, Roadmap & Route Paths"
Cohesion: 0.06
Nodes (44): Content Calendar, Example Post: Diamond Scenario (one signal, one effect run), Five-Part Post Structure (Headline, Data/Question, Solution, Tip, CTA), LinkedIn Plain-Text Formatting Rules, linkedin-post Skill (LinkedIn Posts for Learn Angular), LinkedIn Post Types (incl. Poll & Carousel), Colleague Voice & Slow-Motion Analogy, Learn Angular Interactive Slow-Motion Platform (+36 more)

### Community 2 - "Angular CLI Workspace Config"
Cohesion: 0.05
Nodes (45): build, serve, test, builder, configurations, defaultConfiguration, options, cli (+37 more)

### Community 3 - "GitHub Deploy Workflow"
Cohesion: 0.05
Nodes (45): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, name (+37 more)

### Community 4 - "Tree-Shaking Lab"
Cohesion: 0.11
Nodes (26): TreeShakeNode, INITIAL_METRICS, TreeShakingLab, TREE_CATEGORY_CLASSES, METRIC_TWEEN_STEPS, METRIC_TWEEN_TICK_MS, TREE_SHAKE_BRANCHES, TREE_SHAKE_DURATION_MS (+18 more)

### Community 5 - "DI Decorators & Modifiers Guide"
Cohesion: 0.09
Nodes (33): DiDecoratorsComparison, DiModifiersGuide, ./analytics.service, DI_GLOSSARY, DI_COMPONENT_DIRECTIVE_CURIOSITY, DI_DECORATOR_CARDS, DI_DECORATOR_COMPARISON_ROWS, DI_MODERN_PATTERN_BLOCKS (+25 more)

### Community 6 - "DI Lookup Simulation & Tree Data"
Cohesion: 0.10
Nodes (32): DI_DECORATOR_CODE_SNIPPETS, DI_DEFAULT_CONFIG, DI_EDGE_TRANSITION_LABELS, DI_MODIFIER_OPTIONS, DI_NODE_SHORT_LABELS, DI_NOT_FOUND_REASON_TEXT, DI_PARENT_PROVIDER_OPTIONS, DI_PLAYBACK_INTERVAL_MS (+24 more)

### Community 7 - "Reactivity Graph Data & Tests"
Cohesion: 0.11
Nodes (32): FREE_SHIPPING_MIN, INITIAL_PRECO, INITIAL_QUANTIDADE, REACTIVITY_SCENARIOS, REACTIVITY_STEP_TEXT, SHIPPING_COST, StepTextValue, ReactivityAccentTone (+24 more)

### Community 8 - "GitHub CI Workflow"
Cohesion: 0.06
Nodes (34): concurrency, cancel-in-progress, group, jobs, mutation, unit-and-build, if, name (+26 more)

### Community 9 - "Rendering Summary & Glossary"
Cohesion: 0.09
Nodes (30): ACCENT_BADGE_CLASSES, ACCENT_DEBUGGER_BLOCK_CLASSES, ACCENT_STEP_CLASSES, RENDERING_GLOSSARY, ACTIVATION_ACCENT_BY_STEP, ACTIVATION_DESC_BY_STEP, ACTIVATION_TITLE_BY_STEP, DOM_COMPARISON_ROWS (+22 more)

### Community 10 - "Change Detection Simulation Logic"
Cohesion: 0.13
Nodes (28): PhaseThemeKey, SimulationProfile, buildChangeDetectionSteps(), buildEagerNodes(), buildEagerSummaryNote(), createNodeSnapshot(), GRANULARITY_NOTES, makeTreeState() (+20 more)

### Community 11 - "Change Detection Workbench & Tree"
Cohesion: 0.11
Nodes (26): clickButton(), clickSelector(), el(), CD_PHASES, DEFAULT_TARGET_NODE, INITIAL_NODE_VALUE, LEAF_NODE_IDS, PHASE_DEPTH (+18 more)

### Community 12 - "Package DevDependencies & Tooling"
Cohesion: 0.09
Nodes (29): devDependencies, @angular/build@^22.2.7, @angular/cli@^22.2.7, jsdom@^30.0.0, postcss@^8.5.3, prettier@^3.8.1, @stryker-mutator/core@^10.1.1, @stryker-mutator/vitest-runner@^10.1.1 (+21 more)

### Community 13 - "DI Tree Diagram & Toggles"
Cohesion: 0.12
Nodes (23): DiToggleSwitch, DiTreeNodeCard, DI_TREE_NODES, DI_DEBUGGER_THEME, DI_EDGE_STATE_CLASSES, DI_NODE_CARD_BASE_CLASS, DI_NODE_STATE_CLASSES, DI_OUTCOME_BANNER_CLASSES (+15 more)

### Community 14 - "Sidebar Navigation & Design System"
Cohesion: 0.10
Nodes (12): angular.dev Design System & UI Standards, App Root Template (app.html), HeaderComponent Template (header.html), NavChildItem, NavIconId, NavItem, Sidebar, DummyRouteComponent (+4 more)

### Community 15 - "Page Templates & DI Concepts"
Cohesion: 0.09
Nodes (25): @Service() vs @Injectable() (Angular v22), DiDecoratorsComparison Template, InjectOptions Modifiers (self, skipSelf, host, optional), DiModifiersGuide Template, Angular Injector Hierarchy (ElementInjector to EnvironmentInjector to NullInjector), DiTreeDiagram Template, DiTreeNodeCard Template, DiTreeWorkbench Template (+17 more)

### Community 16 - "Stryker Mutation Testing Config"
Cohesion: 0.08
Nodes (23): checkers, coverageAnalysis, htmlReporter, fileName, ignorePatterns, ignorers, ignoreStatic, incrementalFile (+15 more)

### Community 17 - "Reactivity Graph & Workbench UI"
Cohesion: 0.16
Nodes (18): routes, EDGE_GEOMETRY, ReactivityGraph, ReactivityGraph Template (reactivity-graph.html), REACTIVITY_NODES, REACTIVITY_PLAYBACK_INTERVAL_MS, REACTIVITY_STATUS_LABELS, REACTIVITY_STEP_COPY (+10 more)

### Community 18 - "Ivy Cycle Data & Browser Paint"
Cohesion: 0.18
Nodes (18): BROWSER_PIPELINE_STAGES, IVY_DEBUGGER_BLOCK_TEMPLATES, IVY_FLOW_STEP_ORDER, IVY_FLOW_STEPS_COPY, IVY_PLAYBACK_INTERVAL_MS, IvyStepCopy, LVIEW_NO_CHANGE_LABEL, MEMORY_STATUS_BADGES (+10 more)

### Community 19 - "Core Layout & Angular Imports"
Cohesion: 0.15
Nodes (8): @angular/common, @angular/core, @angular/router, App, Header, Layout, DummyPage, testRoutes

### Community 20 - "Change Detection Routes & Summary"
Cohesion: 0.16
Nodes (14): CHANGE_DETECTION_ROUTES, ChangeDetectionRouteData, zoneJsRoute, zonelessRoute, COMPARISON_ROWS, ONPUSH_COMMON_ERRORS, SUMMARY_LAB_CTAS, CD_SUMMARY_SEO (+6 more)

### Community 21 - "DI Tree Workbench Controller"
Cohesion: 0.11
Nodes (4): DiTreeWorkbench, DiModifierFlags, DiPreset, cycleParentProviderKind()

### Community 22 - "DI Runtime Contract Tests"
Cohesion: 0.16
Nodes (12): AutoProvidedLogger, captureInjection(), ContractAppRoot, ContractChild, ContractParent, ManualLogger, requestedOptions, RESOLVED_TAG (+4 more)

### Community 23 - "Reactivity Workbench & Step Playback"
Cohesion: 0.20
Nodes (9): CdWorkbenchComponent Template (cd-workbench.html), ComponentTreeComponent Template (component-tree.html), ReactivityWorkbench, ReactivityWorkbench Template (reactivity-workbench.html), REACTIVITY_CODE_BLOCKS, ReactivityScenario, createStepPlayback(), advanceOne() (+1 more)

### Community 24 - "Route Data & SEO Metadata"
Cohesion: 0.20
Nodes (13): rxjs@~7.8.0, rxjs, AppRoute, AppRouteData, ActiveRouteMeta, DEFAULT_DOCS_URL, DEFAULT_PAGE_TITLE, getDeepestChild() (+5 more)

### Community 25 - "Ivy Cycle Workbench Controller"
Cohesion: 0.15
Nodes (4): IvyCycleWorkbench, IvyDebuggerBlockTemplate, IvyCycleMode, IvyFlowStepId

### Community 26 - "Change Detection Types & Visual Config"
Cohesion: 0.20
Nodes (14): ChangeDetectionMode, EdgeVisualStatus, ModeMetadata, NodeVisualStatus, OnPushErrorLink, PhaseThemeClasses, ScenarioButtonVariant, ScenarioByMode (+6 more)

### Community 27 - "App Routes & SEO FAQ"
Cohesion: 0.20
Nodes (5): SeoFaqItem, HOME_SEO, LIFE_CYCLE_SEO, REACTIVITY_SEO, SeoFaq

### Community 28 - "Angular Core Runtime Dependencies"
Cohesion: 0.14
Nodes (13): dependencies, @angular/common@^22.2.6, @angular/compiler@^22.2.6, @angular/core@^22.2.6, @angular/forms@^22.2.6, @angular/platform-browser@^22.2.6, @angular/platform-server@^22.2.6, @angular/router@^22.2.6 (+5 more)

### Community 29 - "App Bootstrap & SSR Config"
Cohesion: 0.23
Nodes (7): @angular/ssr@^22.2.7, @angular/platform-browser, @angular/ssr, appConfig, config, serverConfig, serverRoutes

### Community 30 - "SEO Site Config & Title Strategy"
Cohesion: 0.30
Nodes (8): DEFAULT_SEO_DESCRIPTION, DEFAULT_SEO_TITLE, SITE_LANGUAGE, SITE_LOCALE, SITE_NAME, SITE_URL, DummyPage, routes

### Community 31 - "Change Detection Workbench Controller"
Cohesion: 0.15
Nodes (3): CdWorkbench, ChangeDetectionScenarioId, ScenarioOption

### Community 32 - "Reactivity Simulation Engine"
Cohesion: 0.45
Nodes (13): buildReactivitySteps(), dependenciesChanged(), emit(), flushEffect(), getNode(), markConsumersDirty(), read(), readFromOutside() (+5 more)

### Community 33 - "SEO Service & Utilities"
Cohesion: 0.27
Nodes (4): SeoService, buildCanonicalUrl(), buildStructuredData(), seo

### Community 34 - "Ivy Workbench Visual Config"
Cohesion: 0.27
Nodes (9): IvyBrowserPaintCard, TEMPLATE_MOLD_POINTS, ARROW_BASE_CLASS, ARROW_CLASSES, IVY_DEBUGGER_THEME, LAYER_CARD_BASE_CLASS, LAYER_CARD_CLASSES, MODE_BUTTON_BASE_CLASS (+1 more)

### Community 36 - "NPM Scripts & CLI Commands"
Cohesion: 0.20
Nodes (10): scripts, build, ng, start, test, test:coverage, test:mutation, test:mutation:ci (+2 more)

### Community 37 - "Component Tree Visualization"
Cohesion: 0.31
Nodes (3): ComponentTree, NodeRuntimeSnapshot, TreeNodeId

### Community 39 - "Rendering Routes & SEO"
Cohesion: 0.31
Nodes (4): RENDERING_IVY_CYCLE_SEO, RENDERING_SUMMARY_SEO, RenderingSummary, RENDERING_ROUTES

### Community 40 - "Shared Code Debugger Shell"
Cohesion: 0.36
Nodes (4): CodeDebuggerShell, DebuggerCodeBlockView, NoBracesHost, TestShellHost

### Community 41 - "Vite Angular Plugin & Stryker Vitest"
Cohesion: 0.29
Nodes (4): @analogjs/vite-plugin-angular@^2.9.7, @analogjs/vite-plugin-angular, pureUnitSpecs, rootDir

### Community 43 - "Vitest & Life-Cycle Test Helpers"
Cohesion: 0.47
Nodes (5): vitest@^5.0.0, vitest, clickButton(), el(), text()

### Community 45 - "OnPush Simulation Builders & Types"
Cohesion: 0.53
Nodes (3): CdPhaseId, TreeMetrics, ProfileStrategy

### Community 46 - "Dependency Injection Routes & SEO"
Cohesion: 0.53
Nodes (3): DI_SUMMARY_SEO, DI_TREE_SEO, DEPENDENCY_INJECTION_ROUTES

### Community 47 - "Accessibility & Shared Primitives Rules"
Cohesion: 0.40
Nodes (3): Accessible SVG Graph (role=img + aria-label state), CodeDebuggerShell Template (code-debugger-shell.html), TermTooltip Template (term-tooltip.html)

### Community 48 - "Prerender SEO & Crawler Policy"
Cohesion: 0.40
Nodes (3): Robots.txt Crawler & Sitemap Policy, SSG Prerender & Route Metadata SEO Architecture, SeoTitleStrategy

### Community 49 - "Reactivity Glossary"
Cohesion: 0.50
Nodes (3): REACTIVITY_GLOSSARY, ReactivityTermEntry, ReactivityTermId

## Knowledge Gaps
- **30 isolated node(s):** `./analytics.service`, `./analytics.service`, `DiTreeNodeCard Template`, `LifeCycle CodeDebugger Template`, `TreeShakeNode Template` (+25 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 287 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `Core Layout & Angular Imports` to `Lifecycle Debugger & Demo Card`, `Home, Roadmap & Route Paths`, `Tree-Shaking Lab`, `DI Decorators & Modifiers Guide`, `DI Lookup Simulation & Tree Data`, `Reactivity Graph Data & Tests`, `Rendering Summary & Glossary`, `Change Detection Simulation Logic`, `Change Detection Workbench & Tree`, `Package DevDependencies & Tooling`, `DI Tree Diagram & Toggles`, `Sidebar Navigation & Design System`, `Reactivity Graph & Workbench UI`, `Ivy Cycle Data & Browser Paint`, `Change Detection Routes & Summary`, `DI Runtime Contract Tests`, `Route Data & SEO Metadata`, `App Routes & SEO FAQ`, `Angular Core Runtime Dependencies`, `App Bootstrap & SSR Config`, `SEO Site Config & Title Strategy`, `Ivy Workbench Visual Config`, `Shared Step Playback Utility`, `Shared Term Tooltip Component`, `Rendering Routes & SEO`, `Shared Code Debugger Shell`, `Vitest & Life-Cycle Test Helpers`, `Dependency Injection Routes & SEO`?**
  _High betweenness centrality (0.378) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `ReactivityWorkbench Template (reactivity-workbench.html)` (e.g. with `Shared Primitives Reuse Policy (StepPlayback, CodeDebuggerShell, TermTooltip)` and `CdWorkbenchComponent Template (cd-workbench.html)`) actually correct?**
  _`ReactivityWorkbench Template (reactivity-workbench.html)` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `./analytics.service`, `./analytics.service`, `DiTreeNodeCard Template` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lifecycle Debugger & Demo Card` be split into smaller, more focused modules?**
  _Cohesion score 0.0733162830349531 - nodes in this community are weakly interconnected._
- **Why does `ReactivityWorkbench Template (reactivity-workbench.html)` connect `Reactivity Workbench & Step Playback` to `Home, Roadmap & Route Paths`, `Shared Term Tooltip Component`, `Reactivity Graph Data & Tests`, `Shared Code Debugger Shell`, `Page Templates & DI Concepts`, `Accessibility & Shared Primitives Rules`, `Reactivity Graph & Workbench UI`, `Reactivity Glossary`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Home, Roadmap & Route Paths` be split into smaller, more focused modules?**
  _Cohesion score 0.05725490196078432 - nodes in this community are weakly interconnected._
- **Why does `DiTreeWorkbench Template` connect `Page Templates & DI Concepts` to `Reactivity Workbench & Step Playback`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._