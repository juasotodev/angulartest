import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-output',
  imports: [],
  templateUrl: './output.component.html',
  styleUrl: './output.component.scss'
})
export class OutputComponent {

  atributo = input('valor1');
  numberRandom = output<number>({alias: 'numeroAlAzar'});

  doSomething() {
    this.numberRandom.emit(Math.random());
  }

}
