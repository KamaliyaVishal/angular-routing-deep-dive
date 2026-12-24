import { Component, computed, inject, input, OnInit } from '@angular/core';
import {
  RouterOutlet,
  RouterLinkWithHref,
  Resolve,
  ResolveFn,
  ActivatedRoute,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { UsersService } from '../users.service';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-user-tasks',
  styleUrl: './user-tasks.css',
  templateUrl: './user-tasks.html',
})
export class UserTasks implements OnInit {
  userId = input.required<string>();
  private userService = inject(UsersService);
  message = input.required<string>();
  // 2nd Approach: user resolver resolveUserName
  userName = input.required<string>();

  // 1st Approach: Recommanded
  // userName = computed(() => this.userService.users.find((u) => u.id === this.userId())?.name);

  ngOnInit() {
    console.log('UserTasks route static message: ' + this.message);
  }
}

// 2nd Approach: Resolving route related dynamic data
export const resolveUserName: ResolveFn<string> = (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot,
) => {
  const userService = inject(UsersService);
  return userService.users.find((u) => u.id === activatedRoute.paramMap.get('userId'))?.name || '';
};
