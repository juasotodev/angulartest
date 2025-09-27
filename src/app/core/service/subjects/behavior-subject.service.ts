import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BehaviorSubjectService {

  counter = new BehaviorSubject<number>(0);
  doble = this.counter.pipe(
    map( value => value * 2)
  );

  valueOne = new BehaviorSubject<number>(5);
  valueTwo = new BehaviorSubject<number>(10);

  sum = combineLatest([this.valueOne, this.valueTwo]).pipe(
    map(([valueOne, valueTwo]) => valueOne + valueTwo)
  );

}
