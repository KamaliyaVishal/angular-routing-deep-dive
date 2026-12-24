import { RenderMode, ServerRoute } from '@angular/ssr';
import { DUMMY_USERS } from '../dummy-users';

const getUserPrerenderParams = async () =>
  DUMMY_USERS.map((user) => ({ userId: user.id }));

export const serverRoutes: ServerRoute[] = [
  {
    path: 'users/:userId',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getUserPrerenderParams,
  },
  {
    path: 'users/:userId/tasks',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getUserPrerenderParams,
  },
  {
    path: 'users/:userId/tasks/add',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: getUserPrerenderParams,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
