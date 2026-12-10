# Graph Report - add_graphify_command  (2026-12-10)

## Corpus Check
- 166 files · ~61,428 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .ico 1, .xml 1)

## Summary
- 944 nodes · 1942 edges · 53 communities (43 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Lifecycle Debugger & Demo Card
- Angular CLI Workspace Config
- GitHub Deploy Workflow
- DI Decorators & Modifiers Components
- Tree-Shaking Lab Component
- GitHub CI Workflow
- Package DevDependencies & Tooling
- DI Tree Static Data
- Change Detection Simulation Logic
- Rendering Visual Config & Glossary
- Change Detection Data & Visual Config
- DI Templates & Hierarchy Concepts
- Stryker Mutation Testing Config
- Change Detection Tree Data & Wiring
- DI Tree Workbench Controller
- DI Tree Diagram & Node Card
- App Routing & Route Metadata
- DI Toggle Switch & Workbench Tests
- SEO Site Config & Common Pkg
- Shared Step Playback Utility
- DI Runtime Simulation Tests
- Change Detection Feature Routes
- Sidebar Navigation & Route Paths
- Ivy Cycle Workbench Controller
- Ivy Browser Paint Card & Data
- Header Component & RxJS
- Core Layout Container
- Change Detection Workbench Controller
- Rendering Workbench & Tree Shake Node
- Ivy Cycle Data & Interfaces
- Angular Core Runtime Dependencies
- SEO Service & Utilities
- Design System, Tailwind & SEO Policy
- NPM Scripts & CLI Commands
- App Bootstrap & Router Config
- Component Tree Visualization
- Shared Term Tooltip Component
- Angular SSR & Server Config
- Shared Code Debugger Shell
- Vitest & Workbench Test Helpers
- Learning Modules & CD Templates
- Sidebar Component & Expansion
- Home Page & Modules Data
- Vite Angular Plugin & Stryker Vitest
- Shared Stepper Pill Classes
- OnPush Simulation Builders & Types
- Rendering Summary & Routes
- Accessibility & Shared Primitives Rules
- Angular v22 Signals & Input Rules
- Angular Compiler CLI Dependency
- Learn Angular Platform Overview
- Project Tech Stack & Quality Gates

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 63 edges
2. `@angular/router` - 26 edges
3. `DiTreeWorkbench` - 20 edges
4. `IvyCycleWorkbench` - 17 edges
5. `SeoMetadata` - 16 edges
6. `TreeNodeId` - 16 edges
7. `CdWorkbench` - 15 edges
8. `TermTooltip` - 15 edges
9. `with` - 14 edges
10. `HookId` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Angular v22 Signals & Input Binding Rules (NG0950 & linkedSignal)` --conceptually_related_to--> `Angular v22 Best Practices & Signal Guidelines`  [INFERRED]
  AGENTS.md → .gemini/GEMINI.md
- `Tailwind CSS v4 @layer components Rule` --rationale_for--> `angular.dev Design System & UI Standards`  [INFERRED]
  AGENTS.md → .gemini/GEMINI.md
- `HeaderComponent Template (header.html)` --implements--> `angular.dev Design System & UI Standards`  [INFERRED]
  src/app/core/layout/components/header/header.html → .gemini/GEMINI.md
- `Root HTML Document Shell (index.html)` --implements--> `angular.dev Design System & UI Standards`  [INFERRED]
  src/index.html → .gemini/GEMINI.md
- `TermTooltip Template (term-tooltip.html)` --implements--> `AXE & WCAG AA Accessibility Requirements`  [INFERRED]
  src/app/shared/components/term-tooltip/term-tooltip.html → .gemini/GEMINI.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Application Layout Shell Composition** — src_app_app_template, src_app_core_layout_layout_template, src_app_core_layout_components_sidebar_sidebar_template, src_app_core_layout_components_header_header_template, src_app_shared_components_seo_faq_seo_faq_template [EXTRACTED 1.00]
- **Change Detection Laboratory UI** — src_app_features_change_detection_components_cd_workbench_cd_workbench_template, src_app_features_change_detection_components_component_tree_component_tree_template, src_app_features_change_detection_pages_cd_summary_cd_summary_template, readme_module_change_detection [INFERRED 0.95]
- **Interactive Step-by-Step Playback & Code Debugger Workbenches** — src_app_features_dependency_injection_components_di_tree_workbench_di_tree_workbench_template, src_app_features_rendering_components_ivy_cycle_workbench_ivy_cycle_workbench_template, src_app_features_life_cycle_life_cycle_template [INFERRED 0.85]
- **Interactive Hierarchical Tree Diagrams (DI, Lifecycle, Tree Shaking)** — src_app_features_dependency_injection_components_di_tree_diagram_di_tree_diagram_template, src_app_features_life_cycle_components_dom_tree_dom_tree_template, src_app_features_rendering_components_tree_shaking_lab_tree_shaking_lab_template [INFERRED 0.75]

## Communities (53 total, 10 thin omitted)

### Community 0 - "Lifecycle Debugger & Demo Card"
Cohesion: 0.07
Nodes (38): CodeDebugger, DemoCard, DomTree, el(), nodeBtn(), text(), DomStageSummary, HookNodeMeta (+30 more)

### Community 1 - "Angular CLI Workspace Config"
Cohesion: 0.05
Nodes (45): build, serve, test, builder, configurations, defaultConfiguration, options, cli (+37 more)

### Community 2 - "GitHub Deploy Workflow"
Cohesion: 0.05
Nodes (45): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, name (+37 more)

### Community 3 - "DI Decorators & Modifiers Components"
Cohesion: 0.09
Nodes (34): DiDecoratorsComparison, DiModifiersGuide, ./analytics.service, DI_GLOSSARY, DI_COMPONENT_DIRECTIVE_CURIOSITY, DI_DECORATOR_CARDS, DI_DECORATOR_COMPARISON_ROWS, DI_MODERN_PATTERN_BLOCKS (+26 more)

### Community 4 - "Tree-Shaking Lab Component"
Cohesion: 0.12
Nodes (24): INITIAL_METRICS, TreeShakingLab, METRIC_TWEEN_STEPS, METRIC_TWEEN_TICK_MS, TREE_SHAKE_BRANCHES, TREE_SHAKE_DURATION_MS, TREE_SHAKE_NODES, TREE_SHAKE_ROOT_ID (+16 more)

### Community 5 - "GitHub CI Workflow"
Cohesion: 0.06
Nodes (34): concurrency, cancel-in-progress, group, jobs, mutation, unit-and-build, if, name (+26 more)

### Community 6 - "Package DevDependencies & Tooling"
Cohesion: 0.08
Nodes (33): devDependencies, @angular/build@^22.2.7, @angular/cli@^22.2.7, jsdom@^30.0.0, postcss@^8.5.3, prettier@^3.8.1, @stryker-mutator/core@^10.1.1, @stryker-mutator/typescript-checker@^10.1.1 (+25 more)

### Community 7 - "DI Tree Static Data"
Cohesion: 0.12
Nodes (28): DI_DECORATOR_CODE_SNIPPETS, DI_DEFAULT_CONFIG, DI_EDGE_TRANSITION_LABELS, DI_MODIFIER_OPTIONS, DI_NODE_SHORT_LABELS, DI_NOT_FOUND_REASON_TEXT, DI_PARENT_PROVIDER_OPTIONS, DI_STEP_COPY (+20 more)

### Community 8 - "Change Detection Simulation Logic"
Cohesion: 0.14
Nodes (26): SimulationProfile, buildChangeDetectionSteps(), buildEagerNodes(), buildEagerSummaryNote(), createNodeSnapshot(), GRANULARITY_NOTES, makeTreeState(), PROFILE_STRATEGIES (+18 more)

### Community 9 - "Rendering Visual Config & Glossary"
Cohesion: 0.12
Nodes (25): ACCENT_BADGE_CLASSES, ACCENT_DEBUGGER_BLOCK_CLASSES, ACCENT_STEP_CLASSES, RENDERING_GLOSSARY, ACTIVATION_ACCENT_BY_STEP, ACTIVATION_DESC_BY_STEP, ACTIVATION_TITLE_BY_STEP, DOM_COMPARISON_ROWS (+17 more)

### Community 10 - "Change Detection Data & Visual Config"
Cohesion: 0.12
Nodes (22): TREE_NODE_IDS, STRATEGY_META, ComparisonRow, EdgeVisualStatus, ModeMetadata, NodeVisualStatus, OnPushErrorCard, OnPushErrorLink (+14 more)

### Community 11 - "DI Templates & Hierarchy Concepts"
Cohesion: 0.09
Nodes (25): @Service() vs @Injectable() (Angular v22), DiDecoratorsComparison Template, InjectOptions Modifiers (self, skipSelf, host, optional), DiModifiersGuide Template, Angular Injector Hierarchy (ElementInjector to EnvironmentInjector to NullInjector), DiTreeDiagram Template, DiTreeNodeCard Template, DiTreeWorkbench Template (+17 more)

### Community 12 - "Stryker Mutation Testing Config"
Cohesion: 0.08
Nodes (23): checkers, coverageAnalysis, htmlReporter, fileName, ignorePatterns, ignorers, ignoreStatic, incrementalFile (+15 more)

### Community 13 - "Change Detection Tree Data & Wiring"
Cohesion: 0.15
Nodes (18): CD_PHASES, DEFAULT_TARGET_NODE, INITIAL_NODE_VALUE, LEAF_NODE_IDS, PHASE_DEPTH, PHASE_SHORT_LABELS, ROOT_NODE_ID, SHARED_SIGNAL_PARTNER (+10 more)

### Community 14 - "DI Tree Workbench Controller"
Cohesion: 0.09
Nodes (5): DiTreeWorkbench, DEPENDENCY_INJECTION_ROUTES, DiModifierFlags, DiPreset, DiSummary

### Community 15 - "DI Tree Diagram & Node Card"
Cohesion: 0.11
Nodes (13): DiTreeDiagram, DiTreeNodeCard, DI_TREE_NODES, DI_EDGE_STATE_CLASSES, DI_NODE_CARD_BASE_CLASS, DI_NODE_STATE_CLASSES, DI_PROVIDER_PILL_BASE_CLASS, DI_PROVIDER_PILL_STATE_CLASSES (+5 more)

### Community 16 - "App Routing & Route Metadata"
Cohesion: 0.19
Nodes (12): AppRouteData, ActiveRouteMeta, DEFAULT_DOCS_URL, DEFAULT_PAGE_TITLE, getDeepestChild(), injectActiveRouteData(), resolveActiveRouteData(), DummyPage (+4 more)

### Community 17 - "DI Toggle Switch & Workbench Tests"
Cohesion: 0.18
Nodes (15): DiToggleSwitch, DI_PLAYBACK_INTERVAL_MS, DI_PRESETS, DI_DEBUGGER_THEME, DI_OUTCOME_BANNER_CLASSES, DI_PRESET_BTN_BASE_CLASS, DI_PRESET_BTN_STATE_CLASSES, DI_SEGMENT_BTN_BASE_CLASS (+7 more)

### Community 18 - "SEO Site Config & Common Pkg"
Cohesion: 0.19
Nodes (11): @angular/common@^22.2.6, @angular/common, DEFAULT_SEO_DESCRIPTION, DEFAULT_SEO_TITLE, SITE_LANGUAGE, SITE_LOCALE, SITE_NAME, SITE_URL (+3 more)

### Community 19 - "Shared Step Playback Utility"
Cohesion: 0.16
Nodes (5): createStepPlayback(), advanceOne(), stop(), TestPlaybackHost, StepPlayback

### Community 20 - "DI Runtime Simulation Tests"
Cohesion: 0.16
Nodes (12): AutoProvidedLogger, captureInjection(), ContractAppRoot, ContractChild, ContractParent, ManualLogger, requestedOptions, RESOLVED_TAG (+4 more)

### Community 21 - "Change Detection Feature Routes"
Cohesion: 0.18
Nodes (12): CHANGE_DETECTION_ROUTES, ChangeDetectionRouteData, zoneJsRoute, zonelessRoute, COMPARISON_ROWS, ONPUSH_COMMON_ERRORS, SUMMARY_LAB_CTAS, CD_SUMMARY_SEO (+4 more)

### Community 22 - "Sidebar Navigation & Route Paths"
Cohesion: 0.17
Nodes (11): NavChildItem, NavIconId, NavItem, CHANGE_DETECTION_PATHS, CHANGE_DETECTION_SLUGS, DEPENDENCY_INJECTION_PATHS, DEPENDENCY_INJECTION_SLUGS, LIFE_CYCLE_PATH (+3 more)

### Community 23 - "Ivy Cycle Workbench Controller"
Cohesion: 0.15
Nodes (4): IvyCycleWorkbench, IvyDebuggerBlockTemplate, IvyCycleMode, IvyFlowStepId

### Community 24 - "Ivy Browser Paint Card & Data"
Cohesion: 0.17
Nodes (12): IvyBrowserPaintCard, BROWSER_PIPELINE_STAGES, IVY_DEBUGGER_BLOCK_TEMPLATES, IVY_FLOW_STEP_ORDER, IVY_FLOW_STEPS_COPY, IVY_PLAYBACK_INTERVAL_MS, IvyStepCopy, MEMORY_STATUS_BADGES (+4 more)

### Community 25 - "Header Component & RxJS"
Cohesion: 0.23
Nodes (6): rxjs@~7.8.0, @angular/core, rxjs, Header, SeoFaqItem, SeoFaq

### Community 26 - "Core Layout Container"
Cohesion: 0.16
Nodes (7): Layout, DummyPage, testRoutes, RENDERING_SLUGS, AppRoute, RENDERING_IVY_CYCLE_SEO, RENDERING_SUMMARY_SEO

### Community 27 - "Change Detection Workbench Controller"
Cohesion: 0.15
Nodes (3): CdWorkbench, ChangeDetectionScenarioId, ScenarioOption

### Community 28 - "Rendering Workbench & Tree Shake Node"
Cohesion: 0.23
Nodes (10): TreeShakeNode, ARROW_BASE_CLASS, ARROW_CLASSES, IVY_DEBUGGER_THEME, LAYER_CARD_BASE_CLASS, LAYER_CARD_CLASSES, MODE_BUTTON_BASE_CLASS, MODE_BUTTON_STATE_CLASSES (+2 more)

### Community 29 - "Ivy Cycle Data & Interfaces"
Cohesion: 0.24
Nodes (12): LVIEW_NO_CHANGE_LABEL, STATIC_PROFILE_TITLE, BrowserRenderHookState, LayerHighlightState, MemoryComparisonRow, buildBrowserHooks(), buildIvyDebuggerBlocks(), buildIvyFlowSteps() (+4 more)

### Community 30 - "Angular Core Runtime Dependencies"
Cohesion: 0.15
Nodes (12): dependencies, @angular/compiler@^22.2.6, @angular/core@^22.2.6, @angular/forms@^22.2.6, @angular/platform-browser@^22.2.6, @angular/platform-server@^22.2.6, @angular/router@^22.2.6, tslib@^2.3.0 (+4 more)

### Community 31 - "SEO Service & Utilities"
Cohesion: 0.27
Nodes (4): SeoService, buildCanonicalUrl(), buildStructuredData(), seo

### Community 32 - "Design System, Tailwind & SEO Policy"
Cohesion: 0.20
Nodes (9): angular.dev Design System & UI Standards, Robots.txt Crawler & Sitemap Policy, SSG Prerender & Route Metadata SEO Architecture, App Root Template (app.html), HeaderComponent Template (header.html), SidebarComponent Template (sidebar.html), LayoutComponent Template (layout.html), SeoFaq Template (seo-faq.html) (+1 more)

### Community 33 - "NPM Scripts & CLI Commands"
Cohesion: 0.20
Nodes (10): scripts, build, ng, start, test, test:coverage, test:mutation, test:mutation:ci (+2 more)

### Community 34 - "App Bootstrap & Router Config"
Cohesion: 0.33
Nodes (5): @angular/platform-browser, @angular/router, App, appConfig, routes

### Community 35 - "Component Tree Visualization"
Cohesion: 0.31
Nodes (3): ComponentTree, NodeRuntimeSnapshot, TreeNodeId

### Community 37 - "Angular SSR & Server Config"
Cohesion: 0.33
Nodes (5): @angular/ssr@^22.2.7, @angular/ssr, config, serverConfig, serverRoutes

### Community 38 - "Shared Code Debugger Shell"
Cohesion: 0.36
Nodes (4): CodeDebuggerShell, DebuggerCodeBlockView, NoBracesHost, TestShellHost

### Community 39 - "Vitest & Workbench Test Helpers"
Cohesion: 0.32
Nodes (6): vitest@^5.0.0, vitest, clickButton(), clickSelector(), el(), PLAYBACK_INTERVAL_MS

### Community 40 - "Learning Modules & CD Templates"
Cohesion: 0.25
Nodes (8): Module 02: Change Detection (/change-detection), Module 04: Dependency Injection (/dependency-injection), Module 01: Component Lifecycle (/life-cycle), Module 03: Rendering & DOM / Angular Ivy (/rendering), CdWorkbenchComponent Template (cd-workbench.html), ComponentTreeComponent Template (component-tree.html), CdSummaryComponent Template (cd-summary.html), HomeComponent Template (home.html)

### Community 42 - "Home Page & Modules Data"
Cohesion: 0.43
Nodes (3): UPCOMING_HOME_MODULES, Home, UpcomingModuleCard

### Community 43 - "Vite Angular Plugin & Stryker Vitest"
Cohesion: 0.29
Nodes (4): @analogjs/vite-plugin-angular@^2.9.7, @analogjs/vite-plugin-angular, pureUnitSpecs, rootDir

### Community 45 - "OnPush Simulation Builders & Types"
Cohesion: 0.53
Nodes (3): CdPhaseId, TreeMetrics, ProfileStrategy

## Knowledge Gaps
- **25 isolated node(s):** `./analytics.service`, `./analytics.service`, `Angular v22 Best Practices & Signal Guidelines`, `Learn Angular Interactive Slow-Motion Platform`, `Module 01: Component Lifecycle (/life-cycle)` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 267 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `Header Component & RxJS` to `Lifecycle Debugger & Demo Card`, `DI Decorators & Modifiers Components`, `Tree-Shaking Lab Component`, `Package DevDependencies & Tooling`, `Rendering Visual Config & Glossary`, `Change Detection Tree Data & Wiring`, `DI Tree Workbench Controller`, `DI Tree Diagram & Node Card`, `App Routing & Route Metadata`, `DI Toggle Switch & Workbench Tests`, `SEO Site Config & Common Pkg`, `Shared Step Playback Utility`, `DI Runtime Simulation Tests`, `Change Detection Feature Routes`, `Sidebar Navigation & Route Paths`, `Ivy Browser Paint Card & Data`, `Core Layout Container`, `Rendering Workbench & Tree Shake Node`, `Angular Core Runtime Dependencies`, `App Bootstrap & Router Config`, `Shared Term Tooltip Component`, `Angular SSR & Server Config`, `Shared Code Debugger Shell`, `Vitest & Workbench Test Helpers`, `Sidebar Component & Expansion`, `Home Page & Modules Data`, `Rendering Summary & Routes`?**
  _High betweenness centrality (0.344) - this node is a cross-community bridge._
- **What connects `./analytics.service`, `./analytics.service`, `Angular v22 Best Practices & Signal Guidelines` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lifecycle Debugger & Demo Card` be split into smaller, more focused modules?**
  _Cohesion score 0.06811263318112633 - nodes in this community are weakly interconnected._
- **Why does `@angular/router` connect `App Bootstrap & Router Config` to `DI Decorators & Modifiers Components`, `Package DevDependencies & Tooling`, `Sidebar Component & Expansion`, `Home Page & Modules Data`, `Rendering Visual Config & Glossary`, `DI Tree Workbench Controller`, `Rendering Summary & Routes`, `App Routing & Route Metadata`, `SEO Site Config & Common Pkg`, `Change Detection Feature Routes`, `Sidebar Navigation & Route Paths`, `Header Component & RxJS`, `Core Layout Container`, `Angular Core Runtime Dependencies`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Angular CLI Workspace Config` be split into smaller, more focused modules?**
  _Cohesion score 0.04541062801932367 - nodes in this community are weakly interconnected._
- **Why does `DiTreeWorkbench` connect `DI Tree Workbench Controller` to `DI Toggle Switch & Workbench Tests`, `Shared Stepper Pill Classes`, `DI Tree Diagram & Node Card`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `GitHub Deploy Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.050241545893719805 - nodes in this community are weakly interconnected._