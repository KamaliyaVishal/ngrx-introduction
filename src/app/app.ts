import { Component, inject, OnInit, signal } from '@angular/core';
import { CounterOutput } from './counter-output/counter-output';
import { CounterControls } from './counter-controls/counter-controls';
import { Store } from '@ngrx/store';
import { init } from './store/counter.action';

@Component({
  imports: [CounterOutput, CounterControls],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('ngrx-introduction');
  store = inject(Store);

  ngOnInit(): void {
    this.store.dispatch(init());
  }
}
