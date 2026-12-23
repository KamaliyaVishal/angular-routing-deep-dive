import { Component, inject } from '@angular/core';
import { UsersService } from './users.service';
import { User } from './user/user';

@Component({
  imports: [User],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {
  private usersService = inject(UsersService);
  users = this.usersService.users;
}
