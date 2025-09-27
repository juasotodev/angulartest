import { Component, inject } from '@angular/core';
import { DemoService } from '../../service/demo.service';

@Component({
  selector: 'app-c2',
  imports: [],
  templateUrl: './c2.component.html',
  styleUrl: './c2.component.scss',
  providers: [DemoService]
})
export default class C2Component {

  demoService = inject(DemoService);
  constructor() {
    console.log('Constructor');
  }

  ngOnChanges() {
    console.log('ngOnChanges');
  }

  ngOnInit() {
    this.init();
    this.callAPIS();
  }

  init() {}
  callAPIS() {}

  ngOnDestroy() {
    console.log('ngOnDestroy');
  }

}
