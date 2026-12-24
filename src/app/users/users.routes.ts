import { Routes } from '@angular/router';
import { AddTask, canLeaveEditPage } from '../tasks/add-task/add-task';
import { Tasks } from '../tasks/tasks';
import { TasksService } from '../tasks/tasks.service';

export const UserTasksRoutes: Routes = [
  {
    path: '',
    providers: [TasksService],
    children: [
      {
        path: 'tasks',
        component: Tasks, // <your-domain>/users/{userId}/tasks

        // lazy-loads a standalone component on demand only when the user visits that specific route, rather than bundling it into the initial application download.
        // No need for lazy loading here because the entire UserTasksRoutes is already lazy-loaded in app.routes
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
    ],
  },
];
