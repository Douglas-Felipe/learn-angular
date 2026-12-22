export const LIFE_CYCLE_PATH = '/life-cycle';

export const REACTIVITY_SLUGS = {
  summary: 'resumo',
  signals: 'signals',
  effect: 'effect',
  resource: 'resource',
};

export const REACTIVITY_PATHS = {
  root: '/reactivity',
  summary: `/reactivity/${REACTIVITY_SLUGS.summary}`,
  signals: `/reactivity/${REACTIVITY_SLUGS.signals}`,
  effect: `/reactivity/${REACTIVITY_SLUGS.effect}`,
  resource: `/reactivity/${REACTIVITY_SLUGS.resource}`,
};

export const CHANGE_DETECTION_SLUGS = {
  summary: 'resumo',
  zoneJs: 'zone-js',
  zoneless: 'zoneless',
};

export const CHANGE_DETECTION_PATHS = {
  root: '/change-detection',
  summary: `/change-detection/${CHANGE_DETECTION_SLUGS.summary}`,
  zoneJs: `/change-detection/${CHANGE_DETECTION_SLUGS.zoneJs}`,
  zoneless: `/change-detection/${CHANGE_DETECTION_SLUGS.zoneless}`,
};

export const RENDERING_SLUGS = {
  summary: 'resumo',
  ivyCycle: 'ciclo-ivy',
};

export const RENDERING_PATHS = {
  root: '/rendering',
  summary: `/rendering/${RENDERING_SLUGS.summary}`,
  ivyCycle: `/rendering/${RENDERING_SLUGS.ivyCycle}`,
};

export const DEPENDENCY_INJECTION_SLUGS = {
  summary: 'resumo',
  diTree: 'arvore-di',
};

export const DEPENDENCY_INJECTION_PATHS = {
  root: '/dependency-injection',
  summary: `/dependency-injection/${DEPENDENCY_INJECTION_SLUGS.summary}`,
  diTree: `/dependency-injection/${DEPENDENCY_INJECTION_SLUGS.diTree}`,
};
