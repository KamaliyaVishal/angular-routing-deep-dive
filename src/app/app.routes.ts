import { Routes } from '@angular/router';
import { Tasks } from './tasks/tasks';
import { NoTaskPlaceholder } from './tasks/no-task-placeholder/no-task-placeholder';

export const routes: Routes = [
  {
    path: '', // <your-domain>/ or // <your-domain>
    component: NoTaskPlaceholder,
  },
  {
    path: 'tasks',
    component: Tasks, // <your-domain>/tasks
  },
];
