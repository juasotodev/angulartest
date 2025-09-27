import { Injectable } from '@angular/core';

@Injectable()
export class DemoService {

  constructor() { }
  valor = 1;

  increment() {
    this.valor++;
  }

  decrement() {
    this.valor--;
  }

  getMessage(): string {
    return 'Hello from DemoService!';
  }

}
