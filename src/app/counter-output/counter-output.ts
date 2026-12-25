import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { selectCount, selectDoubleCount } from '../store/counter.selector';

@Component({
  imports: [AsyncPipe],
  selector: 'app-counter-output',
  styleUrl: './counter-output.css',
  templateUrl: './counter-output.html',
})
export class CounterOutput {
  count$: Observable<number>;
  doubleCount$: Observable<number>;
  store = inject(Store<{ counter: number }>);

  // Selects the reactive counter state stream from the NgRx store
  constructor() {
    this.count$ = this.store.select(selectCount);
    this.doubleCount$ = this.store.select(selectDoubleCount);
  }
}
