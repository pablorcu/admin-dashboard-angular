import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-mobile-nav',
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Navegación móvil inferior -->
    <nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50 lg:hidden">
      <div class="grid grid-cols-4 py-2">

        <!-- Dashboard -->
        <a
          routerLink="/dashboard"
          routerLinkActive="text-primary-600 dark:text-primary-400"
          class="flex flex-col items-center justify-center p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <i class="fas fa-tachometer-alt text-lg mb-1"></i>
          <span class="text-xs font-medium">Dashboard</span>
        </a>

        <!-- Usuarios -->
        <a
          routerLink="/users"
          routerLinkActive="text-primary-600 dark:text-primary-400"
          class="flex flex-col items-center justify-center p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <i class="fas fa-users text-lg mb-1"></i>
          <span class="text-xs font-medium">Usuarios</span>
        </a>

        <!-- Productos -->
        <a
          routerLink="/products"
          routerLinkActive="text-primary-600 dark:text-primary-400"
          class="flex flex-col items-center justify-center p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <i class="fas fa-box text-lg mb-1"></i>
          <span class="text-xs font-medium">Productos</span>
        </a>

        <!-- Configuración -->
        <a
          routerLink="/settings"
          routerLinkActive="text-primary-600 dark:text-primary-400"
          class="flex flex-col items-center justify-center p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          <i class="fas fa-cog text-lg mb-1"></i>
          <span class="text-xs font-medium">Config</span>
        </a>

      </div>
    </nav>
  `,
  styles: []
})
export class MobileNavComponent {}
