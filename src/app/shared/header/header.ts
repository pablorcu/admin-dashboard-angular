import { Component, Output, EventEmitter, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ThemeService, ColorTheme } from '../../services/theme';
import { AuthService, User } from '../../services/auth';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() toggleTheme = new EventEmitter<void>();

  private destroy$ = new Subject<void>();
  private themeService = inject(ThemeService);
  private authService = inject(AuthService);

  // Estado del componente
  searchQuery = '';
  showThemeDropdown = false;
  showUserMenu = false;
  notificationCount = 4;
  currentUser: User | null = null;
  currentColorTheme = 'blue';
  availableThemes: ColorTheme[] = [];

  ngOnInit() {
    // Suscribirse a cambios del usuario actual
    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.currentUser = user;
      });

    // Suscribirse a cambios del tema de color
    this.themeService.currentColorTheme$
      .pipe(takeUntil(this.destroy$))
      .subscribe(theme => {
        this.currentColorTheme = theme;
      });

    // Obtener temas disponibles
    this.availableThemes = this.themeService.getAvailableColorThemes();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  onToggleTheme() {
    this.toggleTheme.emit();
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      console.log('Searching for:', this.searchQuery);
      // Aquí implementarías la lógica de búsqueda
    }
  }

  toggleThemeDropdown() {
    this.showThemeDropdown = !this.showThemeDropdown;
    if (this.showThemeDropdown) {
      this.showUserMenu = false;
    }
  }

  selectColorTheme(themeName: string) {
    this.themeService.setColorTheme(themeName);
    this.showThemeDropdown = false;
  }

  toggleNotifications() {
    console.log('Toggle notifications');
    // Aquí implementarías la lógica de notificaciones
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
    if (this.showUserMenu) {
      this.showThemeDropdown = false;
    }
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  logout() {
    this.authService.logout();
  }
}
