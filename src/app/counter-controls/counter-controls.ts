import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { increment } from '../store/counter.action';

@Component({
  imports: [],
  selector: 'app-counter-controls',
  styleUrl: './counter-controls.css',
  templateUrl: './counter-controls.html',
})
export class CounterControls {
  constructor(private store: Store) {}

  increment() {
    this.store.dispatch(increment({ value: 2 }));
  }

  decrement() {}
}
