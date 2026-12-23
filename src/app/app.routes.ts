import { Routes } from '@angular/router';
import { Tasks } from './tasks/tasks';
import { NoTaskPlaceholder } from './tasks/no-task-placeholder/no-task-placeholder';
import { UserTasks } from './users/user-tasks/user-tasks';
import { AddTask } from './tasks/add-task/add-task';
import { NotFound } from './not-found/not-found';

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
    children: [
      {
        path: 'tasks',
        component: Tasks, // <your-domain>/users/{userId}/tasks
      },
      {
        path: 'tasks/add',
        component: AddTask, // <your-domain>/users/{userId}/add
      },
      {
        // Defines a default route redirect that automatically forwards the user to the 'tasks' path whenever the URL matches an empty path segment
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'prefix',
      },
    ],
  },
  {
    // fallback for non-found user
    path: '**',
    component: NotFound,
  },
];
