import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ColorTheme {
  name: string;
  colors: Record<string, string>;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'theme';
  private readonly COLOR_THEME_KEY = 'colorTheme';

  private isDarkSubject = new BehaviorSubject<boolean>(false);
  private currentColorThemeSubject = new BehaviorSubject<string>('blue');

  public isDark$ = this.isDarkSubject.asObservable();
  public currentColorTheme$ = this.currentColorThemeSubject.asObservable();

  // Temas de colores disponibles (basados en la plantilla original)
  private colorThemes: Record<string, ColorTheme> = {
    blue: {
      name: 'Blue',
      colors: {
        50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa',
        500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a'
      }
    },
    coral: {
      name: 'Coral',
      colors: {
        50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171',
        500: '#F98866', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d'
      }
    },
    emerald: {
      name: 'Emerald',
      colors: {
        50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399',
        500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b'
      }
    },
    purple: {
      name: 'Purple',
      colors: {
        50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc',
        500: '#a855f7', 600: '#9333ea', 700: '#7c3aed', 800: '#6b21a8', 900: '#581c87'
      }
    }
  };

  constructor() {
    this.initializeTheme();
  }

  private initializeTheme() {
    // Inicializar tema oscuro/claro
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

    this.setDarkMode(isDark);

    // Inicializar tema de colores
    const savedColorTheme = localStorage.getItem(this.COLOR_THEME_KEY) || 'blue';
    this.setColorTheme(savedColorTheme);
  }

  toggleTheme() {
    const currentTheme = this.isDarkSubject.value;
    this.setDarkMode(!currentTheme);
  }

  setDarkMode(isDark: boolean) {
    this.isDarkSubject.next(isDark);
    localStorage.setItem(this.THEME_KEY, isDark ? 'dark' : 'light');

    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setColorTheme(themeName: string) {
    if (!this.colorThemes[themeName]) {
      console.warn(`Theme ${themeName} not found, using blue as default`);
      themeName = 'blue';
    }

    const theme = this.colorThemes[themeName];
    this.currentColorThemeSubject.next(themeName);
    localStorage.setItem(this.COLOR_THEME_KEY, themeName);

    // Aplicar variables CSS
    Object.entries(theme.colors).forEach(([shade, color]) => {
      document.documentElement.style.setProperty(`--primary-${shade}`, color);
    });
  }

  getAvailableColorThemes(): ColorTheme[] {
    return Object.values(this.colorThemes);
  }

  getCurrentColorTheme(): string {
    return this.currentColorThemeSubject.value;
  }

  isDarkMode(): boolean {
    return this.isDarkSubject.value;
  }
}
