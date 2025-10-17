import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private themeService = inject(ThemeService);

  // Datos del formulario
  email = '';
  password = '';
  rememberMe = false;

  // Estado del componente
  isLoading = false;
  errorMessage = '';
  showPassword = false;

  // Demo credentials
  demoEmail = 'admin@demo.com';
  demoPassword = 'demo123';

  onSubmit() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Simular delay de autenticación
    setTimeout(() => {
      const success = this.authService.login(this.email, this.password);

      if (!success) {
        this.errorMessage = 'Credenciales incorrectas. Usa: admin@demo.com / demo123';
      }

      this.isLoading = false;
    }, 1000);
  }

  fillDemo() {
    this.email = this.demoEmail;
    this.password = this.demoPassword;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  selectColorTheme(themeName: string) {
    this.themeService.setColorTheme(themeName);
  }
}
