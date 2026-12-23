import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Users } from './users/users';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Header, Users, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-routing-deep-dive');
}
