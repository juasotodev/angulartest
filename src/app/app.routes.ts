import { Routes } from '@angular/router';
import { PageNotFountComponent } from './feature/page-not-fount/page-not-fount.component';
import { authGuard } from './core/guards/auth.guard';
import { inject } from '@angular/core';
import { AuthService } from './core/service/auth.service';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./core/component/login/login.component')
      .then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./feature/dashboard/dashboard.component')
      .then(m => m.DashboardComponent),
    canActivate: [
      // authGuard
      () => inject(AuthService).isAuth.getValue()
    ]
  },
    {
    path: 'subject',
    loadComponent: () => import('./feature/subjects/subjects/subjects.component')
      .then(m => m.SubjectsComponent)
  },
  {
    path: 'c2',
    loadComponent: () => import('./core/component/c2/c2.component')
  },
  {
    path: 'estilos-component',
    // component: StylesComponentComponent
    loadComponent: () => import('./feature/styles-component/styles-component.component').then(m => m.StylesComponentComponent)
  },
  {
    path: 'lifecycle-manager',
    // component: LifecycleManagerComponent
    loadComponent: () => import('./feature/lifecycle-manager/lifecycle-manager.component').then(m => m.LifecycleManagerComponent)
  },
  {
    path: 'formulario',
    // component: FormularioComponent
    loadComponent: () => import('./feature/angular-material/formulario/formulario.component').then(m => m.FormularioComponent)
  },
  {
    path: 'productos',
    loadChildren: () => import('./feature/products/products.routes')
      .then(m => m.productsRoutes)
  },
  {
    path: 'defer',
    loadComponent: () => import('./feature/defer/defer.component')
      .then(m => m.DeferComponent)
  },
  {
    path: 'subrutas',
    loadComponent: () => import('./feature/base-sub-rutas/base-sub-rutas.component')
      .then(m => m.BaseSubRutasComponent),
    children: [
      {
        path: 'hijo1',
        loadComponent: () => import('./feature/base-sub-rutas/hijo1/hijo1.component')
          .then(m => m.Hijo1Component)
      },
      {
        path: 'hijo2',
        loadComponent: () => import('./feature/base-sub-rutas/hijo2/hijo2.component')
          .then(m => m.Hijo2Component)
      },
      {
        path: 'hijo3',
        loadComponent: () => import('./feature/base-sub-rutas/hijo3/hijo3.component')
          .then(m => m.Hijo3Component)
      },
    ]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    component: PageNotFountComponent
  }
];
