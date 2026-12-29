import { Component, signal } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { headCom } from './header/header';

@Component({
  imports: [RouterOutlet, headCom],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DEC');
}
