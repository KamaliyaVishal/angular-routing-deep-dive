import { Component, computed, input } from '@angular/core';
import { UserModel } from './user.model';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  user = input.required<UserModel>();
  imagePath = computed(() => 'users/' + this.user().avatar);
}
