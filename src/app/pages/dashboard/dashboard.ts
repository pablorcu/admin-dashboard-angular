import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Layout } from '../../shared/layout/layout';
import { AuthService, User } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, Layout],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);

  currentUser: User | null = null;

  // Datos de ejemplo para el dashboard
  stats = [
    {
      title: 'Total Usuarios',
      value: '2,847',
      change: '+12%',
      icon: 'fas fa-users',
      color: 'blue'
    },
    {
      title: 'Ventas del Mes',
      value: '$45,210',
      change: '+8%',
      icon: 'fas fa-dollar-sign',
      color: 'green'
    },
    {
      title: 'Pedidos Pendientes',
      value: '123',
      change: '-5%',
      icon: 'fas fa-shopping-cart',
      color: 'orange'
    },
    {
      title: 'Productos Activos',
      value: '856',
      change: '+3%',
      icon: 'fas fa-box',
      color: 'purple'
    }
  ];

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }
}
