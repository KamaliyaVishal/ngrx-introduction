import { createReducer } from '@ngrx/store';

// Initializes and manages state transitions for the counter feature
const initialState = 0;
export const counterReducer = createReducer(initialState);

// Old way in NgRX
// export function counterReducer(state = initialState) {
//   return state;
// }
