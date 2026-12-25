import { Service } from '@angular/core';
import { Subject } from 'rxjs';

@Service()
export class CounterService {
  counter = 0;
  counterChanged = new Subject<number>();

  increment() {
    this.counter++;
    console.log(this.counter);
    this.counterChanged.next(this.counter);
  }

  decrement() {
    this.counter--;
    console.log(this.counter);
    this.counterChanged.next(this.counter);
  }
}
