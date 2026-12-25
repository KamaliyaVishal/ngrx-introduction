import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of, switchMap, tap, withLatestFrom } from 'rxjs';

import { decrement, increment, init, set } from './counter.action';
import { selectCount } from './counter.selector';

@Injectable()
export class CounterEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store<{ counter: number }>);
  private COUNT = 'count';

  loadCount = createEffect(() =>
    this.actions$.pipe(
      ofType(init),
      switchMap(() => {
        const storedCounter = localStorage.getItem(this.COUNT);
        if (storedCounter) {
          return of(set({ value: +storedCounter }));
        }
        return of(set({ value: 0 }));
      }),
    ),
  );

  saveCount = createEffect(
    () =>
      this.actions$.pipe(
        ofType(increment, decrement),
        withLatestFrom(this.store.select(selectCount)),
        tap(([action, counter]) => {
          console.log(action);
          localStorage.setItem(this.COUNT, counter.toString());
        }),
      ),
    { dispatch: false },
  );
}
