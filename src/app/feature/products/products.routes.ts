import { Routes } from "@angular/router";
import { productResolver } from "./resolvers/product.resolver";

export const productsRoutes: Routes = [
  {
    path: 'listado',
    // component: ProductListComponent
    loadComponent: () => import('./components/product-list/product-list.component')
      .then(m => m.ProductListComponent)
  },
  {
    path: 'item/:id',
    // component: ProductItemComponent
    loadComponent: () => import('./components/product-item/product-item.component')
      .then(m => m.ProductItemComponent),
      resolve: {
        productData: productResolver
      },
      
  },
  {
    path: '',
    redirectTo: 'listado',
    pathMatch: 'full'
  }
]