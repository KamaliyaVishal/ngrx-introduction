import { createAction, props } from '@ngrx/store';

// Follows NgRx '[Source] Event' naming convention for unique action types
export const init = createAction('[Counter] Init');

export const set = createAction('[Counter] Set', props<{ value: number }>());

export const increment = createAction(
  // Follows NgRx '[Source] Event' naming convention for unique action types
  '[Counter] Increment',
  props<{ value: number }>(),
);

export const decrement = createAction(
  // Follows NgRx '[Source] Event' naming convention for unique action types
  '[Counter] Decrement',
  props<{ value: number }>(),
);
