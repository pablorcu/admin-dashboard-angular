import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  id: number;
  email: string;
  name: string;
  avatar?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly AUTH_KEY = 'isAuthenticated';
  private readonly USER_KEY = 'currentUser';

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    this.checkAuthStatus();
  }

  private checkAuthStatus() {
    const isAuth = localStorage.getItem(this.AUTH_KEY) === 'true';
    const userStr = localStorage.getItem(this.USER_KEY);

    if (isAuth && userStr) {
      const user = JSON.parse(userStr);
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(user);
    }
  }

  login(email: string, password: string): boolean {
    // Demo login - en producción esto sería una llamada HTTP
    if (email === 'admin@demo.com' && password === 'demo123') {
      const user: User = {
        id: 1,
        email: email,
        name: 'Administrator',
        avatar: 'https://ui-avatars.com/api/?name=Administrator&background=3b82f6&color=fff'
      };

      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(user);

      localStorage.setItem(this.AUTH_KEY, 'true');
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));

      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout() {
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);

    localStorage.removeItem(this.AUTH_KEY);
    localStorage.removeItem(this.USER_KEY);
    sessionStorage.setItem('fromLogout', 'true');

    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
