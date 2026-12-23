import { Component, computed, inject, input } from '@angular/core';
import { Task } from './task/task';
import { TaskModel } from './task/task.model';
import { TasksService } from './tasks.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Task, RouterLink],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  userId = input.required<string>();
  private taskService = inject(TasksService);
  order = input<'asc' | 'desc'>();

  userTasks = computed(() =>
    this.taskService
      .allTasks()
      .filter((task) => task.userId === this.userId())
      .sort((a, b) => {
        if (this.order() === 'desc') {
          return a.title > b.title ? -1 : 1;
        } else {
          return a.title > b.title ? 1 : -1;
        }
      }),
  );
}
