import { Component, model } from '@angular/core';

@Component({
  selector: 'app-input-model',
  imports: [],
  templateUrl: './input-model.component.html',
  styleUrl: './input-model.component.scss'
})
export class InputModelComponent {

  checked = model(false);

  toggle() {
    this.checked.set(!this.checked());
  }

}
