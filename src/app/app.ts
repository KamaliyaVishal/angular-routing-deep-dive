import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Users } from './users/users';

@Component({
  imports: [Header, Users],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-routing-deep-dive');
}
