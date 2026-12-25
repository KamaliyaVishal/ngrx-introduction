import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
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

  // Selects the reactive counter state stream from the NgRx store
  constructor(private store: Store<{ counter: number }>) {
    this.count$ = store.select(selectCount);
    this.doubleCount$ = store.select(selectDoubleCount);
  }
}
