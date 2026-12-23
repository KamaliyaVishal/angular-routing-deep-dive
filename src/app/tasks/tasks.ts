import { Component, computed, inject, input } from '@angular/core';
import { Task } from './task/task';
import { TaskModel } from './task/task.model';
import { TasksService } from './tasks.service';

@Component({
  imports: [Task],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  userId = input.required<string>();
  private taskService = inject(TasksService);
  userTasks = computed(() =>
    this.taskService.allTasks().filter((task) => task.userId === this.userId()),
  );
}
