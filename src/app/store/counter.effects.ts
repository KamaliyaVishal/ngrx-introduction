import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { tap, withLatestFrom } from 'rxjs';

import { decrement, increment } from './counter.action';
import { selectCount } from './counter.selector';

@Injectable()
export class CounterEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store<{ counter: number }>);

  saveCount = createEffect(
    () =>
      this.actions$.pipe(
        ofType(increment, decrement),
        withLatestFrom(this.store.select(selectCount)),
        tap(([action, counter]) => {
          console.log(action);
          localStorage.setItem('count', counter.toString());
        }),
      ),
    { dispatch: false },
  );
}
