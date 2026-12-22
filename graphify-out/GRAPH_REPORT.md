# Graph Report - nova-tela-reatividade-12b53d  (2026-12-22)

## Corpus Check
- 234 files · ~81,574 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1295 nodes · 2857 edges · 61 communities (54 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.89)
- Token cost: 348,651 input · 0 output

## Community Hubs (Navigation)
- Reactivity Graph & Workbench
- Lifecycle Simulation & Debugger
- Resource Lab & Race Demo
- Project Overview & Workspace Rules
- Core Layout, Header & Sidebar
- Tree-Shaking Lab
- Angular CLI Workspace Config
- GitHub Deploy Workflow
- Change Detection Simulation Logic
- GitHub CI Workflow
- Signal Equality Demo
- Rendering Summary & Glossary
- DI Lookup Simulation
- Untracked Demo
- Ivy Cycle Data & Workbench
- Change Detection Workbench & Tree Data
- Stryker Mutation Testing Config
- DI Summary & Guides
- Change Detection Types & Visual Config
- DI Types, Summary Data & Glossary
- Package DevDependencies & Tooling
- Change Detection Summary & Paths
- DI Workbench Visuals & Toggles
- DI Tree Workbench Controller
- Ivy Cycle Workbench Controller
- App Bootstrap & SSR Config
- Package Manifest & Dependencies
- SEO Service & Title Strategy
- DI Runtime Contract Tests
- Effect Guide & Draft Demo
- Signals Guide & Demos
- Shared Code Tokenizer
- Route Data & SEO Metadata
- Change Detection Workbench Controller
- DI Tree Diagram & Node Cards
- Code Shell & Reactive Primitives
- Reactivity Summary Page
- App & Feature Routes
- SEO Utilities & Structured Data
- Ivy Visual Config
- Angular Runtime Dependencies
- Component Tree Visualization
- Shared Term Tooltip
- Step Playback Tests & Types
- NPM Scripts
- Change Detection Routes & SEO
- Reactivity Code Cases
- Code Debugger Shell Internals
- Vitest & Analog Plugin
- DI Concepts & Injector Hierarchy
- Reactivity Routes & SEO
- Step Playback Utility
- DI Parent Provider Diagram
- OnPush Profile & Tree Metrics
- Rendering Routes & SEO
- Stryker TypeScript Checker
- Browser Paint & Render Hooks
- Angular Signal Guidelines
- Robots & Crawler Policy
- DI Node Card Template
- Tree-Shake Node Template

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 90 edges
2. `CodeDebuggerShell` - 40 edges
3. `@angular/router` - 29 edges
4. `TermTooltip` - 25 edges
5. `DiTreeWorkbench` - 21 edges
6. `IvyCycleWorkbench` - 18 edges
7. `SeoMetadata` - 17 edges
8. `CdWorkbench` - 16 edges
9. `TreeNodeId` - 16 edges
10. `buildReactivitySteps()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Shared Primitives Reuse Policy (StepPlayback, CodeDebuggerShell, TermTooltip)` --references--> `CodeDebuggerShell`  [EXTRACTED]
  AGENTS.md → src/app/shared/components/code-debugger-shell/code-debugger-shell.ts
- `Shared Primitives Reuse Policy (StepPlayback, CodeDebuggerShell, TermTooltip)` --references--> `TermTooltip`  [EXTRACTED]
  AGENTS.md → src/app/shared/components/term-tooltip/term-tooltip.ts
- `Signals Direct Notification` --semantically_similar_to--> `Example Post: Diamond Scenario (one signal, one effect run)`  [INFERRED] [semantically similar]
  src/app/features/change-detection/pages/cd-summary/cd-summary.html → .claude/skills/linkedin-post/SKILL.md
- `Technical Rigor on Angular Internals` --semantically_similar_to--> `Source-Grounded Facts & Experiences Rule`  [INFERRED] [semantically similar]
  AGENTS.md → .claude/skills/linkedin-post/SKILL.md
- `ComponentTreeComponent Template (component-tree.html)` --implements--> `Memory vs. DOM Simultaneous Visualization`  [INFERRED]
  src/app/features/change-detection/components/component-tree/component-tree.html → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Responsive Navigation Shell** — src_app_core_layout_layout_template, src_app_core_layout_components_sidebar_sidebar_template, src_app_core_layout_components_header_header_template, src_app_core_layout_layout_off_canvas_menu [INFERRED 0.95]
- **Evolution of Change Detection: Zone.js, OnPush, Signals** — src_app_features_change_detection_pages_cd_summary_cd_summary_zone_js_doorman_analogy, src_app_features_change_detection_pages_cd_summary_cd_summary_onpush_do_not_disturb_analogy, src_app_features_change_detection_pages_cd_summary_cd_summary_signals_direct_notification [EXTRACTED 1.00]
- **Available Learning Modules (01-05)** — readme_module_lifecycle, readme_module_change_detection, readme_module_rendering, readme_module_di, readme_module_reactivity [EXTRACTED 1.00]
- **Angular DI Resolution Model** — src_app_features_dependency_injection_pages_di_summary_di_summary_token_provider_injector, src_app_features_dependency_injection_pages_di_summary_di_summary_provider_scopes, src_app_features_dependency_injection_components_di_tree_diagram_di_tree_diagram_injector_hierarchy, src_app_features_dependency_injection_components_di_modifiers_guide_di_modifiers_guide_inject_options [INFERRED 0.85]
- **Ivy Rendering Model** — src_app_features_rendering_pages_rendering_summary_rendering_summary_ivy_anatomy, src_app_features_rendering_components_ivy_cycle_workbench_ivy_cycle_workbench_ivy_5_layer_flow, src_app_features_rendering_components_ivy_cycle_workbench_ivy_cycle_workbench_bindingupdated [INFERRED 0.85]
- **Life Cycle Debug Workspace** — src_app_features_life_cycle_life_cycle_template, src_app_features_life_cycle_components_demo_card_demo_card_template, src_app_features_life_cycle_components_dom_tree_dom_tree_template, src_app_features_life_cycle_components_code_debugger_code_debugger_template [EXTRACTED 1.00]
- **Two-Phase Reactive Propagation Model** — src_app_features_reactivity_components_reactivity_workbench_reactivity_workbench_push_pull_propagation, src_app_features_reactivity_components_reactivity_workbench_reactivity_workbench_lazy_evaluation, src_app_features_reactivity_components_reactivity_workbench_reactivity_workbench_glitch_free [EXTRACTED 1.00]
- **Side-by-Side Comparison Demos** — src_app_features_reactivity_components_draft_demo_draft_demo_template, src_app_features_reactivity_components_equality_demo_equality_demo_template, src_app_features_reactivity_components_race_demo_race_demo_template, src_app_features_reactivity_components_size_picker_demo_size_picker_demo_template, src_app_features_reactivity_components_untracked_demo_untracked_demo_template [INFERRED 0.85]

## Communities (61 total, 7 thin omitted)

### Community 0 - "Reactivity Graph & Workbench"
Cohesion: 0.05
Nodes (68): Accessible SVG Graph (role=img + aria-label state), EDGE_GEOMETRY, Push/Pull Edge Flow Visualization, ReactivityGraph, ReactivityGraph Template (reactivity-graph.html), ReactivityWorkbench, ReactivityWorkbench Template (reactivity-workbench.html), REACTIVITY_GLOSSARY (+60 more)

### Community 1 - "Lifecycle Simulation & Debugger"
Cohesion: 0.06
Nodes (43): CodeDebugger, LifeCycle CodeDebugger Template, DemoCard, LifeCycle DemoCard Template, DomTree, el(), nodeBtn(), text() (+35 more)

### Community 2 - "Resource Lab & Race Demo"
Cohesion: 0.07
Nodes (30): RaceDemo, RaceDemo Template, ResourceWorkbench, ResourceWorkbench Template, DEMO_USERS, EDITED_USER, FAKE_API_DELAY_MS, RESOURCE_CLASS_CODE (+22 more)

### Community 3 - "Project Overview & Workspace Rules"
Cohesion: 0.07
Nodes (34): Content Calendar, Example Post: Diamond Scenario (one signal, one effect run), Five-Part Post Structure (Headline, Data/Question, Solution, Tip, CTA), LinkedIn Plain-Text Formatting Rules, linkedin-post Skill (LinkedIn Posts for Learn Angular), LinkedIn Post Types (incl. Poll & Carousel), Learn Angular Workspace Rules (AGENTS.md), Learn Angular Interactive Slow-Motion Platform (+26 more)

### Community 4 - "Core Layout, Header & Sidebar"
Cohesion: 0.06
Nodes (20): SSG Prerender & Route Metadata SEO Architecture, App Root Template (app.html), Header, HeaderComponent Template (header.html), NavChildItem, NavIconId, NavItem, Sidebar (+12 more)

### Community 5 - "Tree-Shaking Lab"
Cohesion: 0.10
Nodes (29): TreeShakeNode, INITIAL_METRICS, Ivy Instruction-Level Tree Shaking, TreeShakingLab Template, TreeShakingLab, METRIC_TWEEN_STEPS, METRIC_TWEEN_TICK_MS, TREE_SHAKE_BRANCHES (+21 more)

### Community 6 - "Angular CLI Workspace Config"
Cohesion: 0.05
Nodes (45): build, serve, test, builder, configurations, defaultConfiguration, options, cli (+37 more)

### Community 7 - "GitHub Deploy Workflow"
Cohesion: 0.05
Nodes (45): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, name (+37 more)

### Community 8 - "Change Detection Simulation Logic"
Cohesion: 0.11
Nodes (31): CD_PHASES, PHASE_DEPTH, CdDebugStep, PhaseThemeKey, SimulationProfile, buildChangeDetectionSteps(), buildEagerNodes(), buildEagerSummaryNote() (+23 more)

### Community 9 - "GitHub CI Workflow"
Cohesion: 0.06
Nodes (34): concurrency, cancel-in-progress, group, jobs, mutation, unit-and-build, if, name (+26 more)

### Community 10 - "Signal Equality Demo"
Cohesion: 0.11
Nodes (18): createPanelLab(), EqualityDemo, EqualityDemo Template, EQUALITY_CASES, EQUALITY_EXAMPLES, EQUALITY_INITIAL_USER, EQUALITY_POINTS_STEP, EQUALITY_ARROW_CLASSES (+10 more)

### Community 11 - "Rendering Summary & Glossary"
Cohesion: 0.10
Nodes (26): ACCENT_DEBUGGER_BLOCK_CLASSES, IVY_DEBUGGER_THEME, RENDERING_GLOSSARY, ACTIVATION_ACCENT_BY_STEP, ACTIVATION_DESC_BY_STEP, ACTIVATION_TITLE_BY_STEP, DOM_COMPARISON_ROWS, DOM_CONCEPT_CARDS (+18 more)

### Community 12 - "DI Lookup Simulation"
Cohesion: 0.13
Nodes (26): DI_DECORATOR_CODE_SNIPPETS, DI_DEFAULT_CONFIG, DI_EDGE_TRANSITION_LABELS, DI_MODIFIER_OPTIONS, DI_NODE_SHORT_LABELS, DI_NOT_FOUND_REASON_TEXT, DI_PARENT_PROVIDER_OPTIONS, DI_STEP_COPY (+18 more)

### Community 13 - "Untracked Demo"
Cohesion: 0.12
Nodes (18): UntrackedDemo Template, UntrackedDemo, UNTRACKED_BLOCK_CODE, UNTRACKED_FEEDBACK, UNTRACKED_INITIAL_FEEDBACK, UNTRACKED_KEY_LINE, UNTRACKED_PANELS, UNTRACKED_SOURCES (+10 more)

### Community 14 - "Ivy Cycle Data & Workbench"
Cohesion: 0.16
Nodes (21): IvyBrowserPaintCard, BROWSER_PIPELINE_STAGES, IVY_DEBUGGER_BLOCK_TEMPLATES, IVY_FLOW_STEP_ORDER, IVY_FLOW_STEPS_COPY, IVY_PLAYBACK_INTERVAL_MS, IvyStepCopy, LVIEW_NO_CHANGE_LABEL (+13 more)

### Community 15 - "Change Detection Workbench & Tree Data"
Cohesion: 0.14
Nodes (19): clickButton(), clickSelector(), el(), DEFAULT_TARGET_NODE, INITIAL_NODE_VALUE, LEAF_NODE_IDS, PHASE_SHORT_LABELS, PLAYBACK_INTERVAL_MS (+11 more)

### Community 16 - "Stryker Mutation Testing Config"
Cohesion: 0.08
Nodes (23): checkers, coverageAnalysis, htmlReporter, fileName, ignorePatterns, ignorers, ignoreStatic, incrementalFile (+15 more)

### Community 17 - "DI Summary & Guides"
Cohesion: 0.17
Nodes (14): @angular/core, DiDecoratorsComparison, DI_GLOSSARY, DI_DECORATOR_CARDS, DI_DECORATOR_COMPARISON_ROWS, DI_MODIFIER_COMBINATIONS, DI_MODIFIER_GUIDE_CARDS, DI_OVERVIEW_PILLARS (+6 more)

### Community 18 - "Change Detection Types & Visual Config"
Cohesion: 0.15
Nodes (20): ROOT_NODE_ID, EDGE_CLASSES, STATUS_VISUAL_META, STRATEGY_META, ChangeDetectionMode, EdgeVisualStatus, ModeMetadata, NodeVisualStatus (+12 more)

### Community 19 - "DI Types, Summary Data & Glossary"
Cohesion: 0.14
Nodes (20): ./analytics.service, DI_COMPONENT_DIRECTIVE_CURIOSITY, DI_MODERN_PATTERN_BLOCKS, DI_MODERN_PATTERNS_EXAMPLE, DI_SUMMARY_TO_LAB_CTA, DiAccentTone, DiCuriosityNote, DiDecoratorComparisonCard (+12 more)

### Community 20 - "Package DevDependencies & Tooling"
Cohesion: 0.10
Nodes (21): devDependencies, @angular/build@^22.2.7, @angular/cli@^22.2.7, jsdom@^30.0.0, postcss@^8.5.3, @stryker-mutator/vitest-runner@^10.1.1, tailwindcss@^4.1.12, @tailwindcss/postcss@^4.1.12 (+13 more)

### Community 21 - "Change Detection Summary & Paths"
Cohesion: 0.12
Nodes (16): CHANGE_DETECTION_PATHS, CHANGE_DETECTION_SLUGS, DEPENDENCY_INJECTION_PATHS, DEPENDENCY_INJECTION_SLUGS, LIFE_CYCLE_PATH, REACTIVITY_PATHS, REACTIVITY_SLUGS, RENDERING_PATHS (+8 more)

### Community 22 - "DI Workbench Visuals & Toggles"
Cohesion: 0.17
Nodes (16): DiToggleSwitch, DI_PLAYBACK_INTERVAL_MS, DI_PRESETS, DI_ACCENT_DEBUGGER_BLOCK_CLASSES, DI_DEBUGGER_THEME, DI_OUTCOME_BANNER_CLASSES, DI_PRESET_BTN_BASE_CLASS, DI_PRESET_BTN_STATE_CLASSES (+8 more)

### Community 23 - "DI Tree Workbench Controller"
Cohesion: 0.13
Nodes (5): DiTreeWorkbench, DiTreeWorkbench Template, DiModifierFlags, DiPreset, cycleParentProviderKind()

### Community 24 - "Ivy Cycle Workbench Controller"
Cohesion: 0.14
Nodes (8): bindingUpdated() LView Slot Comparison, Ivy 5-Layer Render Flow (Trigger -> TView -> LView -> RNode -> Browser Paint), IvyCycleWorkbench, IvyCycleWorkbench Template, IvyDebuggerBlockTemplate, IvyCycleMode, IvyFlowStepId, Ivy Internal Anatomy (TView, LView/LContainer, RNode)

### Community 25 - "App Bootstrap & SSR Config"
Cohesion: 0.19
Nodes (10): angular.dev Design System & UI Standards, @angular/platform-browser, @angular/router, @angular/ssr, App, appConfig, config, serverConfig (+2 more)

### Community 26 - "Package Manifest & Dependencies"
Cohesion: 0.11
Nodes (18): @angular/forms@^22.2.6, @angular/platform-server@^22.2.6, tslib@^2.3.0, @angular/compiler-cli@^22.2.0, prettier@^3.8.1, @stryker-mutator/core@^10.1.1, @vitest/coverage-v8@^5.1.0, name (+10 more)

### Community 27 - "SEO Service & Title Strategy"
Cohesion: 0.20
Nodes (10): @angular/common, DEFAULT_SEO_DESCRIPTION, DEFAULT_SEO_TITLE, SITE_LANGUAGE, SITE_LOCALE, SITE_NAME, SITE_URL, DummyPage (+2 more)

### Community 28 - "DI Runtime Contract Tests"
Cohesion: 0.15
Nodes (13): ServiceDecoratorKind, AutoProvidedLogger, captureInjection(), ContractAppRoot, ContractChild, ContractParent, ManualLogger, requestedOptions (+5 more)

### Community 29 - "Effect Guide & Draft Demo"
Cohesion: 0.18
Nodes (9): DraftDemo, DraftDemo Template, DRAFT_CLEAN_CODE, DRAFT_LEAKY_CODE, DRAFT_SAVE_DELAY_MS, EFFECT_DAILY_CASES, EFFECT_MISTAKES, EffectGuide (+1 more)

### Community 30 - "Signals Guide & Demos"
Cohesion: 0.20
Nodes (10): SearchFilterDemo, SizePickerDemo, FILTER_CODE, FILTER_PRODUCTS, SHOP_PRODUCTS, SIGNALS_DAILY_CASES, SIGNALS_MISTAKES, SIZE_LINKED_CODE (+2 more)

### Community 31 - "Shared Code Tokenizer"
Cohesion: 0.26
Nodes (15): classifyIdentifier(), CodeLanguage, CodeTokenKind, findBalancedEnd(), KEYWORDS, matchAt(), mergeTokens(), PRIMITIVE_TYPES (+7 more)

### Community 32 - "Route Data & SEO Metadata"
Cohesion: 0.23
Nodes (11): AppRoute, AppRouteData, ActiveRouteMeta, DEFAULT_DOCS_URL, DEFAULT_PAGE_TITLE, getDeepestChild(), injectActiveRouteData(), resolveActiveRouteData() (+3 more)

### Community 33 - "Change Detection Workbench Controller"
Cohesion: 0.22
Nodes (4): CdWorkbench, Eager vs OnPush Comparison, CdWorkbenchComponent Template (cd-workbench.html), Live Metrics Bar

### Community 34 - "DI Tree Diagram & Node Cards"
Cohesion: 0.15
Nodes (11): DiTreeNodeCard, DI_TREE_NODES, DI_EDGE_STATE_CLASSES, DI_NODE_CARD_BASE_CLASS, DI_NODE_STATE_CLASSES, DI_PROVIDER_PILL_BASE_CLASS, DI_PROVIDER_PILL_STATE_CLASSES, DiLookupStep (+3 more)

### Community 35 - "Code Shell & Reactive Primitives"
Cohesion: 0.19
Nodes (6): SearchFilterDemo Template, SizePickerDemo Template, ReactivitySummary Template, CodeDebuggerShell, CodeDebuggerShell Template (code-debugger-shell.html), CodeToken

### Community 36 - "Reactivity Summary Page"
Cohesion: 0.24
Nodes (8): REACTIVITY_CHOICES, REACTIVITY_CONCEPTS, REACTIVITY_FLOW, CodeCase, ReactivityChoice, ReactivityConcept, ReactivityAccentTone, ReactivitySummary

### Community 37 - "App & Feature Routes"
Cohesion: 0.24
Nodes (6): routes, DI_SUMMARY_SEO, DI_TREE_SEO, DEPENDENCY_INJECTION_ROUTES, HOME_SEO, LIFE_CYCLE_SEO

### Community 38 - "SEO Utilities & Structured Data"
Cohesion: 0.27
Nodes (4): SeoService, buildCanonicalUrl(), buildStructuredData(), seo

### Community 39 - "Ivy Visual Config"
Cohesion: 0.18
Nodes (10): ACCENT_BADGE_CLASSES, ACCENT_STEP_CLASSES, ARROW_BASE_CLASS, ARROW_CLASSES, LAYER_CARD_BASE_CLASS, LAYER_CARD_CLASSES, TREE_CATEGORY_CLASSES, LayerHighlightState (+2 more)

### Community 40 - "Angular Runtime Dependencies"
Cohesion: 0.18
Nodes (10): dependencies, @angular/common@^22.2.6, @angular/compiler@^22.2.6, @angular/core@^22.2.6, @angular/platform-browser@^22.2.6, @angular/router@^22.2.6, @angular/ssr@^22.2.7, rxjs@~7.8.0 (+2 more)

### Community 41 - "Component Tree Visualization"
Cohesion: 0.38
Nodes (4): ComponentTree, ComponentTreeComponent Template (component-tree.html), NodeRuntimeSnapshot, TreeNodeId

### Community 42 - "Shared Term Tooltip"
Cohesion: 0.29
Nodes (4): @Service() vs @Injectable() (Angular v22), DiDecoratorsComparison Template, TermTooltip Template (term-tooltip.html), TermTooltip

### Community 44 - "NPM Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, ng, start, test, test:coverage, test:mutation, test:mutation:ci (+2 more)

### Community 45 - "Change Detection Routes & SEO"
Cohesion: 0.36
Nodes (7): CHANGE_DETECTION_ROUTES, ChangeDetectionRouteData, zoneJsRoute, zonelessRoute, CD_SUMMARY_SEO, CD_ZONE_JS_SEO, CD_ZONELESS_SEO

### Community 46 - "Reactivity Code Cases"
Cohesion: 0.22
Nodes (4): CodeCases, CodeCases Template, SignalsGuide, SignalsGuide Template

### Community 47 - "Code Debugger Shell Internals"
Cohesion: 0.36
Nodes (4): DebuggerCodeBlockView, NoBracesHost, TestShellHost, CODE_TOKEN_CLASSES

### Community 48 - "Vitest & Analog Plugin"
Cohesion: 0.22
Nodes (6): @analogjs/vite-plugin-angular@^2.9.7, vitest@^5.0.0, @analogjs/vite-plugin-angular, vitest, pureUnitSpecs, rootDir

### Community 49 - "DI Concepts & Injector Hierarchy"
Cohesion: 0.28
Nodes (8): DiModifiersGuide, InjectOptions Modifiers (self, skipSelf, host, optional), DiModifiersGuide Template, Angular Injector Hierarchy (ElementInjector to EnvironmentInjector to NullInjector), Component and Directive Injection (discouraged as default), Provider Types and Scopes, DiSummary Page Template, DI Core Triad (Token, Provider, Injector)

### Community 50 - "Reactivity Routes & SEO"
Cohesion: 0.39
Nodes (5): REACTIVITY_EFFECT_SEO, REACTIVITY_RESOURCE_SEO, REACTIVITY_SIGNALS_SEO, REACTIVITY_SUMMARY_SEO, REACTIVITY_ROUTES

### Community 51 - "Step Playback Utility"
Cohesion: 0.46
Nodes (3): createStepPlayback(), advanceOne(), stop()

### Community 52 - "DI Parent Provider Diagram"
Cohesion: 0.48
Nodes (3): DiTreeDiagram, DiTreeDiagram Template, DiParentProviderKind

### Community 53 - "OnPush Profile & Tree Metrics"
Cohesion: 0.53
Nodes (3): CdPhaseId, TreeMetrics, ProfileStrategy

### Community 54 - "Rendering Routes & SEO"
Cohesion: 0.53
Nodes (3): RENDERING_IVY_CYCLE_SEO, RENDERING_SUMMARY_SEO, RENDERING_ROUTES

## Knowledge Gaps
- **20 isolated node(s):** `App Root Template (app.html)`, `angular.dev Design System & UI Standards`, `DiTreeNodeCard Template`, `IvyBrowserPaintCard Template`, `TreeShakeNode Template` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 282 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `DI Summary & Guides` to `Reactivity Graph & Workbench`, `Lifecycle Simulation & Debugger`, `Resource Lab & Race Demo`, `Project Overview & Workspace Rules`, `Core Layout, Header & Sidebar`, `Tree-Shaking Lab`, `Change Detection Simulation Logic`, `Signal Equality Demo`, `Rendering Summary & Glossary`, `Untracked Demo`, `Ivy Cycle Data & Workbench`, `Change Detection Workbench & Tree Data`, `Change Detection Types & Visual Config`, `Change Detection Summary & Paths`, `DI Workbench Visuals & Toggles`, `App Bootstrap & SSR Config`, `Package Manifest & Dependencies`, `SEO Service & Title Strategy`, `DI Runtime Contract Tests`, `Effect Guide & Draft Demo`, `Signals Guide & Demos`, `Route Data & SEO Metadata`, `DI Tree Diagram & Node Cards`, `Reactivity Summary Page`, `App & Feature Routes`, `Ivy Visual Config`, `Angular Runtime Dependencies`, `Step Playback Tests & Types`, `Change Detection Routes & SEO`, `Reactivity Code Cases`, `Code Debugger Shell Internals`, `Rendering Routes & SEO`?**
  _High betweenness centrality (0.382) - this node is a cross-community bridge._
- **What connects `App Root Template (app.html)`, `angular.dev Design System & UI Standards`, `DiTreeNodeCard Template` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Reactivity Graph & Workbench` be split into smaller, more focused modules?**
  _Cohesion score 0.05362614913176711 - nodes in this community are weakly interconnected._
- **Why does `CodeDebuggerShell` connect `Code Shell & Reactive Primitives` to `Reactivity Graph & Workbench`, `Lifecycle Simulation & Debugger`, `Resource Lab & Race Demo`, `Project Overview & Workspace Rules`, `Tree-Shaking Lab`, `Signal Equality Demo`, `Rendering Summary & Glossary`, `Untracked Demo`, `Ivy Cycle Data & Workbench`, `DI Summary & Guides`, `DI Workbench Visuals & Toggles`, `DI Tree Workbench Controller`, `Ivy Cycle Workbench Controller`, `Effect Guide & Draft Demo`, `Signals Guide & Demos`, `Reactivity Summary Page`, `Shared Term Tooltip`, `Reactivity Code Cases`, `Code Debugger Shell Internals`, `DI Concepts & Injector Hierarchy`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Lifecycle Simulation & Debugger` be split into smaller, more focused modules?**
  _Cohesion score 0.062037037037037036 - nodes in this community are weakly interconnected._
- **Why does `createStepPlayback()` connect `Step Playback Utility` to `Reactivity Graph & Workbench`, `Lifecycle Simulation & Debugger`, `Step Playback Tests & Types`, `Ivy Cycle Data & Workbench`, `Change Detection Workbench & Tree Data`, `DI Workbench Visuals & Toggles`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Resource Lab & Race Demo` be split into smaller, more focused modules?**
  _Cohesion score 0.07259528130671507 - nodes in this community are weakly interconnected._