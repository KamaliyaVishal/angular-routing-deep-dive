import { Component, computed, input } from '@angular/core';
import { UserModel } from './user.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  user = input.required<UserModel>();
  imagePath = computed(() => 'users/' + this.user().avatar);
}
