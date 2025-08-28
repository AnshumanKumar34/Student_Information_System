import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { SessionLog, SessionLogService } from '../../services/session-log';
import { FormsModule } from '@angular/forms'; // ✅ for ngModel if needed

@Component({
  selector: 'app-session-logs',
  templateUrl: './session-logs.html',
  styleUrls: ['./session-logs.css'],
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule]  // ✅ removed HttpClientModule
})
export class SessionLogsComponent implements OnInit {
  logs: SessionLog[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private sessionLogService: SessionLogService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.sessionLogService.getAllLogs().subscribe({
      next: (data: SessionLog[]) => {
        this.logs = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load session logs';
        this.isLoading = false;
      }
    });
  }
}
