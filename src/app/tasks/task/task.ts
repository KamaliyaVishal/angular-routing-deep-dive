import { Component, inject, input } from '@angular/core';
import { TasksService } from '../tasks.service';
import { TaskModel } from './task.model';

@Component({
  imports: [],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  task = input.required<TaskModel>();
  private tasksService = inject(TasksService);

  onComplete() {
    this.tasksService.removeTask(this.task().id);
  }
}
