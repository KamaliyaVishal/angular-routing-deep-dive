import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';
import { TaskModel } from './task.model';
import { Card } from '../../shared/card/card';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [Card, DatePipe],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  task = input.required<TaskModel>();
  private tasksService = inject(TasksService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  onComplete() {
    this.tasksService.removeTask(this.task().id);
    this.router.navigate(['./'], {
      relativeTo: this.activatedRoute,
      onSameUrlNavigation: 'reload',
      queryParamsHandling: 'preserve',
    });
  }
}
