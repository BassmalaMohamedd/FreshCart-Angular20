import { redirectIfAuthGuard } from './core/guards/redirect-if-auth.guard';

import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth.guard';
import { guestGuard } from './core/guard/guest.guard';
import { AllordersComponent } from './features/products/order/allorders/allorders.component';

export const routes: Routes = [
  {
    path: 'payment-return',
    title: 'Payment Return',
    loadComponent: () => import('./features/products/order/payment-return/payment-return.component').then(c => c.PaymentReturnComponent),
  },
  { path: 'allorders', title: 'All Orders', canActivate: [authGuard], component: AllordersComponent },
  
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'register', title: 'Register', canActivate: [guestGuard], loadComponent: () => import('./features/auth/register/register.component').then(c => c.RegisterComponent) },
  { path: 'login', title: 'Login', canActivate: [guestGuard], loadComponent: () => import('./features/auth/login/login.component').then(c => c.LoginComponent) },
  {
    path: 'home',
    title: 'Home',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/home/home.component').then((c) => c.HomeComponent),
  },
  {
    path: 'products',
    title: 'Product',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./shared/components/products-shared/products-shared.component').then((c) => c.ProductsSharedComponent),
  },
  {
    path: 'details/:id',
    title: 'Product-Details',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/details/details.component').then((c) => c.DetailsComponent),
  },
  {
    path: 'cart',
    title: 'Cart',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/cart/cart.component').then((c) => c.CartComponent),
  },
  {
    path: 'brands',
    title: 'Brands',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/brands/brands.component').then((c) => c.BrandsComponent),
  },
  {
    path: 'categories',
    title: 'Categories',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/categories/categories.component').then((c) => c.CategoriesComponent),
  },
  {
    path: 'wishlist',
    title: 'Wishlist',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then((c) => c.WishlistComponent),
  },
  {
    path: 'auth/forgot',
    loadComponent: () => import('./features/auth/forgot/forgot.component').then(c => c.ForgotComponent)
  },
  {
    path: 'auth/verify',
    loadComponent: () => import('./features/auth/verify/verify.component').then(c => c.VerifyComponent)
  },
  {
    path: 'auth/reset',
    loadComponent: () => import('./features/auth/reset/reset.component').then(c => c.ResetComponent)
  },
  {
    path: 'order/:cartId',
    title: 'Request Order',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/order/order/order.component').then((c) => c.OrderComponent),
  },
  {
    path: 'allorders',
    title: 'All Orders',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/order/allorders/allorders.component').then((c) => c.AllordersComponent),
  },

  {
    path: '**',
    title: 'Not-Found',
    loadComponent: () =>
      import('./features/products/not-found/not-found.component').then((c) => c.NotFoundComponent),
  }
];
