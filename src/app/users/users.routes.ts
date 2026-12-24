import { Routes } from '@angular/router';
import { Tasks } from '../tasks/tasks';
import { AddTask, canLeaveEditPage } from '../tasks/add-task/add-task';

export const UserTasksRoutes: Routes = [
  {
    path: 'tasks',
    component: Tasks, // <your-domain>/users/{userId}/tasks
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
