import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { interval } from 'rxjs';
import { Persona } from './zoneless.interface';
import { ZonelessNS } from './zoneless.ns';
import { SAtributoComponent } from '../../selector/s-atributo/s-atributo.component';
import { SClaseComponent } from '../../selector/s-clase/s-clase.component';

@Component({
  selector: 'app-zoneless',
  imports: [
    SAtributoComponent,
    SClaseComponent
  ],
  templateUrl: './zoneless.component.html',
  styleUrl: './zoneless.component.scss'
})
export class ZonelessComponent {

  counter = 0;
  counterInterval = 0;
  // counterInterval = signal(0);
  //_change = inject(ChangeDetectorRef);

  nombre: string | number = 'Angular';
  persona: Persona = {
    nombre: 'Leonardo',
    edad: 28
  }

  metodoPunto(parametro: ZonelessNS.Point) {
  }

  params = { x: 10, y: 20, z: 30 };

  hola() {
    this.metodoPunto(this.params);
  }

  personaZone: ZonelessNS.PersonaZone = {};

  constructor() {
    setInterval(() => {
      this.counterInterval++;
      // this.counterInterval.update(n => n + 1);
      //this._change.markForCheck();
    }, 1000);
  }

  getCounter() {
    return interval(1000);
  }

  increment() {
    this.counter++;
  }

}
