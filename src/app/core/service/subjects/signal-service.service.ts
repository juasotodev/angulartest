import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SignalServiceService {

  counter = signal<number>(0);
  doble = computed(()=> this.counter() * 2);

  valueOne = signal<number>(5);
  valueTwo = signal<number>(10);

  sum = computed(() => this.valueOne() + this.valueTwo());
  
}
