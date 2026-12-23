import { Component, computed, inject, input } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { UsersService } from '../users.service';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-user-tasks',
  styleUrl: './user-tasks.css',
  templateUrl: './user-tasks.html',
})
export class UserTasks {
  userId = input.required<string>();
  private userService = inject(UsersService);

  userName = computed(() => this.userService.users.find((u) => u.id === this.userId())?.name);
}
