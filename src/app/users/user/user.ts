import { Component, computed, input } from '@angular/core';
import { UserModel } from './user.model';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  user = input.required<UserModel>();
  imagePath = computed(() => 'users/' + this.user().avatar);
}
