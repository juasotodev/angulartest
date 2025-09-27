import { Component } from '@angular/core';
import { ParticulaXComponent } from './particula-x/particula-x.component';
import { ParticulaYComponent } from './particula-y/particula-y.component';
import { ParticulaZComponent } from './particula-z/particula-z.component';

@Component({
  selector: 'app-defer',
  imports: [
    ParticulaXComponent,
    ParticulaYComponent,
    ParticulaZComponent
  ],
  templateUrl: './defer.component.html',
  styleUrl: './defer.component.scss'
})
export class DeferComponent {

  loadParticulaY = false;
}
