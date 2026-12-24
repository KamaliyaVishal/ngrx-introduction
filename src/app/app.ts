import { Component, signal } from '@angular/core';
import { CounterOutput } from './counter-output/counter-output';
import { CounterControls } from './counter-controls/counter-controls';

@Component({
  imports: [CounterOutput, CounterControls],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ngrx-introduction');
}
