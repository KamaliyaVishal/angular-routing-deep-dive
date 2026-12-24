import { Routes } from '@angular/router';
import { AddTask, canLeaveEditPage } from '../tasks/add-task/add-task';

export const UserTasksRoutes: Routes = [
  {
    path: 'tasks',
    // component: Tasks, // <your-domain>/users/{userId}/tasks

    // lazy-loads a standalone component on demand only when the user visits that specific route, rather than bundling it into the initial application download.
    loadComponent: () => import('../tasks/tasks').then((mod) => mod.Tasks),
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'tasks/add',
    component: AddTask, // <your-domain>/users/{userId}/add
    canDeactivate: [canLeaveEditPage],
  },
  {
    // Defines a default route redirect that automatically forwards the user to the 'tasks' path whenever the URL matches an empty path segment
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'prefix',
  },
];
