import { Component } from '@angular/core';
import { LifecycleComponent } from '../lifecycle/lifecycle.component';

@Component({
  selector: 'app-lifecycle-manager',
  imports: [LifecycleComponent],
  templateUrl: './lifecycle-manager.component.html',
  styleUrl: './lifecycle-manager.component.scss'
})
export class LifecycleManagerComponent {

  lifecyclecomponentIsVisible = false;
  lifecycleInputText = 'Some Random Number: ' + Math.random() * 100;

  onToggleVisibility(): void {
    this.lifecyclecomponentIsVisible = !this.lifecyclecomponentIsVisible;
  }

  onChangeInputText(): void {
    this.lifecycleInputText = 'Some Random Number: ' + Math.random() * 100;
  }
}
