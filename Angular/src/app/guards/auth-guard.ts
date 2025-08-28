import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const currentUser = this.authService.getCurrentUser();

    // ⛔ Not logged in
    if (!currentUser) {
      // allow login & register without redirect loop
      if (state.url === '/login' || state.url === '/register' || state.url === '/') {
        return true;
      }
      this.router.navigate(['/login']);
      return false;
    }

    //  Already logged in → prevent access to /login or /register
    if (state.url === '/login' || state.url === '/register') {
      if (currentUser.role === 'ADMIN') {
        this.router.navigate(['/admin-dashboard']);
      } else if (currentUser.role === 'STUDENT') {
        this.router.navigate(['/student-dashboard']);
      } else {
        this.router.navigate(['/']);
      }
      return false;
    }

    //  Role restriction (if defined in route data)
    const requiredRole = route.data['role'];
    if (!requiredRole) {
      return true;
    }

    if (currentUser.role === requiredRole) {
      return true;
    }

    //  Role mismatch
    console.warn(`❌ Access denied. Required: ${requiredRole}, but user is ${currentUser.role}`);
    this.router.navigate(['/unauthorized']);
    return false;
  }
}
