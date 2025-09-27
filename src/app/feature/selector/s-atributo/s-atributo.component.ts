import { Component, ElementRef, Host, HostListener, inject, Renderer2 } from '@angular/core';

@Component({
  selector: '[app-s-atributo]',
  imports: [],
  templateUrl: './s-atributo.component.html',
  styleUrl: './s-atributo.component.scss'
})
export class SAtributoComponent {

  el = inject(ElementRef);
  renderer = inject(Renderer2);

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'peru');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
  }

}
