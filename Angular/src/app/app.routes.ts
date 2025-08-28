import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { StudentDashboard } from './components/student-dashboard/student-dashboard';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { StudentEditForm } from './components/student-edit-form/student-edit-form';
import { AdminEditFormComponent } from './components/admin-edit-form/admin-edit-form';
import { SessionLogsComponent } from './admin/session-logs/session-logs';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Home },

  // ✅ guest-only pages
  { path: 'login', component: Login, canActivate: [AuthGuard], data: { guestOnly: true } },
  { path: 'register', component: Register, canActivate: [AuthGuard], data: { guestOnly: true } },

  // ✅ role-protected pages
  { path: 'student-dashboard', component: StudentDashboard, canActivate: [AuthGuard], data: { role: 'STUDENT' } },
  { path: 'admin-dashboard', component: AdminDashboard, canActivate: [AuthGuard], data: { role: 'ADMIN' } },

  { path: 'student-edit-form', component: StudentEditForm, canActivate: [AuthGuard], data: { role: 'STUDENT' } },
  { path: 'admin-edit-form', component: AdminEditFormComponent, canActivate: [AuthGuard], data: { role: 'ADMIN' } },

  { path: 'session-logs', component: SessionLogsComponent, canActivate: [AuthGuard], data: { role: 'ADMIN' } },

  { path: '**', redirectTo: '' }
];
