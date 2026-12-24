import {
  Injectable,
  signal,
  inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private isBrowser = isPlatformBrowser(this.platformId);

  // Logged-in user
  readonly user = signal<string | null>(null);

  constructor() {

    // Access sessionStorage only in browser
    if (this.isBrowser) {
      const savedUser = sessionStorage.getItem('username');
      this.user.set(savedUser);
    }
  }

  // Login functionality
  login(username: string, password: string): boolean {

    const validUsername = username?.trim();

    if (!validUsername || !password?.trim()) {
      return false;
    }

    // Demo authentication only
    if (this.isBrowser) {
      sessionStorage.setItem('username', validUsername);
    }

    this.user.set(validUsername);

    return true;
  }

  // Logout functionality
  logout(): void {

    if (this.isBrowser) {
      sessionStorage.removeItem('username');
    }

    this.user.set(null);

    this.router.navigate(['/login']);
  }

  // Check login status
  isLoggedIn(): boolean {
    return this.user() !== null;
  }

  // Get logged-in username
  getUsername(): string | null {
    return this.user();
  }

}