import { Component, effect, inject, OnInit, resource, ResourceStatus, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { catchError, Observable } from 'rxjs';
import { IProduct } from '../../interfaces/product.interface';
import { ErrorMessageComponent } from '../../../../core/component/error-message/error-message.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductSearchComponent } from '../product-search/product-search.component';

@Component({
  selector: 'app-product-list',
  imports: [
    RouterLink,
    AsyncPipe,
    ProductSearchComponent,
    ErrorMessageComponent,
    CommonModule
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  productService = inject(ProductService);
  products$!: Observable<IProduct[]>;
  errorMessage: string = '';
  descProduct = signal('phone');

  constructor() {
    effect(() => {
      console.log(ResourceStatus[this.resource.status()], 'STATUS');
      console.log(this.resource.value(), 'DATA');
    })
  }

  // resource => promesas
  // rxResource => observables

  // resource = resource({
  //   loader: async() => {
  //     const rpta = await fetch('https://dummyjson.com/products');
  //     const data = await rpta.json();
  //     return data.products as IProduct[];
  //   }
  // });

  resource = rxResource({
    request: () => this.descProduct(),
    loader: (request) => {
      try {
        return this.productService.searchProducts(request.request);
      } catch (error) {
        throw error;
      }
    }
  });


  onSearch(descripcion: string) {
    console.log('Descripción buscada:', descripcion);
    this.descProduct.set(descripcion);
  }




  ngOnInit() {
  //   this.products$ = this.productService.getAll().pipe(
  //     catchError((error: string) => {
  //       console.error('Error fetching products:', error);
  //       this.errorMessage = error;
  //       throw error; // Rethrow the error after logging it
  //     })
  //   );
  //   // this.products$.subscribe({
  //   //   next: (products) => console.log('Products:', products),
  //   //   error: (error) => console.error('Error fetching products:', error)
  //   // });
  }

}
