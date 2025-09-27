import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';

@Component({
  selector: 'app-view-child',
  imports: [],
  templateUrl: './view-child.component.html',
  styleUrl: './view-child.component.scss'
})
export class ViewChildComponent {
  divElement = viewChild<ElementRef>('elemento');
  ngOnInit() {
    console.log('Hola',this.divElement());
  }

}
