import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { userComponent } from './user/user';

@Component({
  imports: [RouterOutlet, userComponent],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DEC');
}
