import { Component, signal } from '@angular/core';
import { userComponent } from './user/user';

@Component({
  imports: [ userComponent],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DEC');
}
