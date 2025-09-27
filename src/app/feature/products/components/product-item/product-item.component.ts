import { Component, input } from '@angular/core';
import { map, Observable } from 'rxjs';
import { IProduct } from '../../interfaces/product.interface';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-product-item',
  imports: [AsyncPipe],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss'
})
export class ProductItemComponent {
  id = input();
  product$!: Observable<IProduct>;

  constructor(private activeRoute: ActivatedRoute) {
    this.product$ = this.activeRoute.data.pipe(
      map(data => data['productData'])
    );
  }

}
