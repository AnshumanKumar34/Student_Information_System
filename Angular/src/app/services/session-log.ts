import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SessionLog {
  id: number;
  userId: number;
  role: string;
  loginTime: string;
  logoutTime: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class SessionLogService {
  private apiUrl = 'http://localhost:8080/api/sessions';

  constructor(private http: HttpClient) {}

  // Get all logs
  getAllLogs(): Observable<SessionLog[]> {
    return this.http.get<SessionLog[]>(this.apiUrl);
  }

  // Log login
  logLogin(userId: number, role: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/login?userId=${userId}&role=${role}`, {});
  }

  // Log logout
  logLogout(userId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/logout?userId=${userId}`, {});
  }
}
