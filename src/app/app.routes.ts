/**
 * Application routing configuration with authentication guards.
 *
 * This file defines the main routing structure for the Angular application,
 * including protected routes that require authentication and public routes
 * accessible without authentication.
 *
 * @fileoverview Main application routes with authentication guards
 */

/**
 * Authentication guard function that protects routes requiring user authentication.
 *
 * Checks if the user is authenticated using the AuthService. If authenticated,
 * allows access to the route. If not authenticated, redirects to the login page.
 *
 * @returns {boolean} True if user is authenticated, false otherwise
 */

/**
 * Login guard function that prevents authenticated users from accessing the login page.
 *
 * Checks if the user is already authenticated. If authenticated, redirects to the
 * dashboard. If not authenticated, allows access to the login page.
 *
 * @returns {boolean} True if user is not authenticated, false otherwise
 */

/**
 * Application routes configuration array.
 *
 * Defines all application routes including:
 * - Default route redirecting to login
 * - Login route with loginGuard protection
 * - Protected routes (dashboard, products, users, notifications, settings) with authGuard
 * - Wildcard route for 404 handling
 *
 * Protected routes use lazy loading for better performance, except for the dashboard
 * which is eagerly loaded.
 *
 * @type {Routes}
 */

import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';

// Guard para rutas protegidas
import { inject } from '@angular/core';
import { AuthService } from './services/auth';
import { Router } from '@angular/router';


const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};


const loginGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    router.navigate(['/dashboard']);
    return false;
  } else {
    return true;
  }
};


export const routes: Routes = [
  // Ruta por defecto
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // Página de login
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [loginGuard]
  },

  // Rutas protegidas (requieren autenticación)
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products').then(m => m.ProductsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/users/users').then(m => m.UsersComponent),
    canActivate: [authGuard]
  },
  {
    path: 'notifications',
    loadComponent: () => import('./pages/notifications/notifications').then(m => m.NotificationsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings').then(m => m.SettingsComponent),
    canActivate: [authGuard]
  },

  // Ruta para páginas no encontradas
  { path: '**', redirectTo: '/login' }
];
