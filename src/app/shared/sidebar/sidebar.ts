import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  private authService = inject(AuthService);

  // Estado de submenús
  private openSubmenus = new Set<string>();

  toggleSubmenu(submenu: string) {
    if (this.openSubmenus.has(submenu)) {
      this.openSubmenus.delete(submenu);
    } else {
      this.openSubmenus.add(submenu);
    }
  }

  isSubmenuOpen(submenu: string): boolean {
    return this.openSubmenus.has(submenu);
  }

  logout() {
    this.authService.logout();
  }

  getSidebarStyles() {
    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      // En móvil, usar posición fixed y transform
      return {
        'position': 'fixed',
        'top': '0',
        'left': '0',
        'height': '100vh',
        'transform': this.isOpen ? 'translateX(0)' : 'translateX(-100%)'
      };
    } else {
      // En desktop, también permitir ocultar/mostrar
      if (this.isOpen) {
        return {
          'position': 'relative',
          'transform': 'translateX(0)',
          'width': '256px'
        };
      } else {
        return {
          'position': 'relative',
          'transform': 'translateX(-100%)',
          'width': '0px',
          'overflow': 'hidden'
        };
      }
    }
  }
}
