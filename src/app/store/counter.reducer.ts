import { createReducer, on } from '@ngrx/store';
import { decrement, increment, set } from './counter.action';

// Initializes and manages state transitions for the counter feature
const initialState = 0;
export const counterReducer = createReducer(
  initialState,
  on(increment, (state, action) => state + action.value),
  on(decrement, (state, action) => state - action.value),
  on(set, (state, action) => action.value),
);

// Supports in old NgRX versions
// export function counterReducer(state = initialState, action: any) {
//   if (action.type === '[Counter] Increment') {
//     return state + action.value;
//   }
//   return state;
// }
