import { Routes } from '@angular/router';
import { Tasks } from './tasks/tasks';
import { NoTaskPlaceholder } from './tasks/no-task-placeholder/no-task-placeholder';
import { UserTasks } from './users/user-tasks/user-tasks';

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
  },
];
