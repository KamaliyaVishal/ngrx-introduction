import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs';
import { decrement, increment } from './counter.action';

@Injectable()
export class CounterEffects {
  private actions$ = inject(Actions);

  saveCount = createEffect(
    () =>
      this.actions$.pipe(
        ofType(increment, decrement),
        tap((action) => {
          console.log(action);
          localStorage.setItem('count', action.value.toString());
        }),
      ),
    { dispatch: false },
  );
}
