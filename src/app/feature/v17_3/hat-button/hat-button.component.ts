import { Component, HostAttributeToken, inject } from '@angular/core';

@Component({
  selector: '[app-hat-button]',
  imports: [],
  templateUrl: './hat-button.component.html',
  styleUrl: './hat-button.component.scss'
})
export class HatButtonComponent {
  //Host-Attributte-Token
  primaryLabel = inject(new HostAttributeToken('primaryLabel'));
  secondaryLabel = inject(new HostAttributeToken('secondaryLabel'), {optional: true});
  optionalLabel = inject(new HostAttributeToken('secondaryLabel'), {optional: true})|| 'Default Optional Label';

}
