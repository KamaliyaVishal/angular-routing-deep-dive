import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';
import { CanDeactivate, CanDeactivateFn, Router, RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-add-task',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {
  userId = input.required<string>();
  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDate = signal('');
  private tasksService = inject(TasksService);
  private router = inject(Router);
  submitted = false;

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle(),
        summary: this.enteredSummary(),
        date: this.enteredDate(),
      },
      this.userId(),
    );
    this.submitted = true;

    this.router.navigate(['/users', this.userId(), 'tasks'], {
      // Replaces the current URL in the browser's history stack instead of adding a new entry, preventing the user from returning to the previous page when clicking the Back button.
      replaceUrl: true,
    });
  }
}

export const canLeaveEditPage: CanDeactivateFn<AddTask> = (component) => {
  if (component.submitted) {
    return true;
  }

  if (component.enteredTitle() || component.enteredSummary() || component.enteredDate()) {
    return window.confirm(
      'Are you sure you want to leave this page? Any unsaved changes will be lost.',
    );
  }
  return true;
};
