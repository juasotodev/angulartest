import { ResolveFn } from '@angular/router';
import { IProduct } from '../interfaces/product.interface';
import { inject } from '@angular/core';
import { ProductService } from '../services/product.service';

export const productResolver: ResolveFn<IProduct> = (route, state) => {
  console.log('Resolver: productResolver');
  const id = Number(route.paramMap.get('id'));
  return inject(ProductService).getById(id);
};
