import { CanMatchFn, RedirectCommand, Router, Routes } from '@angular/router';
import { NoTaskPlaceholder } from './tasks/no-task-placeholder/no-task-placeholder';
import { resolveUserName, UserTasks } from './users/user-tasks/user-tasks';
import { NotFound } from './not-found/not-found';
import { inject } from '@angular/core';

const dummyCanMatch: CanMatchFn = (route, segment) => {
  const router = inject(Router);
  const shouldGetAccess = Math.random();
  if (shouldGetAccess < 0.8) {
    return true;
  }
  return new RedirectCommand(router.parseUrl('/unauthorized'));
};

export const routes: Routes = [
  {
    path: '', // <your-domain>/ or // <your-domain>
    component: NoTaskPlaceholder,
  },
  // {
  //   path: 'tasks',
  //   component: Tasks, // <your-domain>/tasks
  // },

  // Dynamic routers path
  {
    path: 'users/:userId', // <your-domain>/users/{userId}
    component: UserTasks,

    // Route defination in seperate file
    // children: UserTasksRoutes,

    loadChildren: () => import('./users/users.routes').then((mod) => mod.UserTasksRoutes),

    // Add static data to route
    data: {
      message: 'Meaningful info here',
    },

    //Resolving route related dynamic data
    resolve: {
      userName: resolveUserName,
    },
    canMatch: [dummyCanMatch],
  },
  {
    // fallback for non-found user
    path: '**',
    component: NotFound,
  },
];
