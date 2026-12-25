import { createAction } from '@ngrx/store';

export const increment = createAction(
  // Follows NgRx '[Source] Event' naming convention for unique action types
  '[Counter] Increment',
);
