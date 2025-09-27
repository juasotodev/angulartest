import { HttpClient } from '@angular/common/http';
import { Component, computed, effect, inject, input, Input } from '@angular/core';

@Component({
  selector: 'app-input-signal',
  imports: [],
  templateUrl: './input-signal.component.html',
  styleUrl: './input-signal.component.scss'
})
export class InputSignalComponent {
  //formas de comunicacion
  //@Input() nombre: string = '';

  //inputsSignals
    // string, unmero, objeto, array, boolean
  name = input<string | number>();
  firstName = input.required();
  enable = input(false, {
    transform: (value: boolean | string) => typeof value === 'string' ? false: value
  });
  country = input<string>('', {
    alias: 'pais',
  });
  age = input(0);
  ageDouble = computed(() => this.age() * 2);
  id = input<number | string>(0);
  http = inject(HttpClient);

  constructor() {
    effect((onCleanup) => {
      const sub = this.http.get('https://jsonplaceholder.typicode.com/todos/' + this.id())
      .subscribe(data => {
        console.log('consume el servicio::::',data);
      });
      onCleanup(() => sub.unsubscribe());
    })
  }

  ngOnInit() {
  }

}
