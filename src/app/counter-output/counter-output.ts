import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { CounterService } from '../counter.service';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-counter-output',
  styleUrl: './counter-output.css',
  templateUrl: './counter-output.html',
})
export class CounterOutput {
  count$: Observable<number>;

  // Selects the reactive counter state stream from the NgRx store
  constructor(private store: Store<{ counter: number }>) {
    this.count$ = store.select((state) => state.counter);
  }
}
