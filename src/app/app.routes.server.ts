import { RenderMode, ServerRoute } from '@angular/ssr';

/** Todas as rotas viram HTML estático no build (SSG) para que o Google indexe o conteúdo sem rodar JS. */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
