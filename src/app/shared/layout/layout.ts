import { Component, OnInit, OnDestroy, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar';
import { HeaderComponent } from '../header/header';
import { MobileNavComponent } from '../mobile-nav/mobile-nav';
import { ThemeService } from '../../services/theme';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  imports: [CommonModule, SidebarComponent, HeaderComponent, MobileNavComponent],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private themeService = inject(ThemeService);

  sidebarOpen = true;
  isMobile = false;

  ngOnInit() {
    this.checkScreenSize();
    this.themeService.isDark$.pipe(takeUntil(this.destroy$)).subscribe();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    const wasMobile = this.isMobile;
    this.isMobile = window.innerWidth < 1024;

    // Solo cambiar el estado del sidebar si el tipo de pantalla cambió
    if (wasMobile !== this.isMobile) {
      if (!this.isMobile) {
        // En desktop, mostrar sidebar por defecto
        this.sidebarOpen = true;
      } else {
        // En mobile, ocultar sidebar por defecto
        this.sidebarOpen = false;
      }
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    if (this.isMobile) {
      this.sidebarOpen = false;
    }
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
