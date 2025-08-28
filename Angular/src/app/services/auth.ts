import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { User } from '../models/user';
import { SessionLogService } from './session-log';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth'; 
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private http: HttpClient, private sessionLogService: SessionLogService) {
    const savedUser = localStorage.getItem('currentUser');
    const parsed: User | null = savedUser ? JSON.parse(savedUser) : null;

    this.currentUserSubject = new BehaviorSubject<User | null>(
      parsed && parsed.token ? parsed : null
    );

    this.currentUser = this.currentUserSubject.asObservable();
  }

  // ✅ login request + session logging
  login(email: string, password: string): Observable<User> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password }).pipe(
      map(response => {
        if (!response || !response.token || response.token === 'null') {
          throw new Error('Invalid login response: missing or null token');
        }

        const user: User = {
          email: response.email,
          role: (response.role || '').replace('ROLE_', '') as 'STUDENT' | 'ADMIN',
          token: response.token
        };

        localStorage.setItem('currentUser', JSON.stringify(user));
        if (response.id) {
          localStorage.setItem('userId', response.id.toString());
        }

        this.currentUserSubject.next(user);

        // ✅ Call session log login
        const userId = response.id;
        if (userId) {
          this.sessionLogService.logLogin(userId, user.role).subscribe({
            next: () => console.log('Login logged'),
            error: (err: any) => console.error('Failed to log login', err)
          });
        }

        return user;
      }),
      catchError(err => {
        let errorMsg = err?.error?.message || err?.message || 'Login failed';
        return throwError(() => new Error(errorMsg));
      })
    );
  }

  // ✅ logout + session logging
  logout(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.sessionLogService.logLogout(Number(userId)).subscribe({
        next: () => console.log('Logout logged'),
        error: (err) => console.error('Failed to log logout', err)
      });
    }

    localStorage.removeItem('currentUser');
    localStorage.removeItem('userId');
    this.currentUserSubject.next(null);
  }

  // ✅ Getters
  getCurrentUser(): User | null {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  }

  getCurrentRole(): 'STUDENT' | 'ADMIN' | null {
    const role = this.currentUserSubject.value?.role;
    if (role === 'STUDENT' || role === 'ADMIN') return role;
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value?.token;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'ADMIN';
  }

  isStudent(): boolean {
    return this.currentUserSubject.value?.role === 'STUDENT';
  }
}
