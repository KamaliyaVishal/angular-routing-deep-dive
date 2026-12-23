import { Component, input } from '@angular/core';
import { Task } from './task/task';
import { TaskModel } from './task/task.model';

@Component({
  imports: [Task],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  userId = input.required<string>();
  userTasks: TaskModel[] = [];
}
