import { createReducer, on } from '@ngrx/store';
import { increment } from './counter.action';

// Initializes and manages state transitions for the counter feature
const initialState = 0;
export const counterReducer = createReducer(
  initialState,
  on(increment, (state, action) => state + action.value),
);

// Old way in NgRX
// export function counterReducer(state = initialState) {
//   return state;
// }
