package com.example.student.service;

import com.example.student.entity.SessionLog;
import com.example.student.repository.SessionLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SessionLogService {
    private final SessionLogRepository repo;

    public void logLogin(Long userId, String role) {
        SessionLog log = new SessionLog();
        log.setUserId(userId);
        log.setRole(role);
        log.setLoginTime(LocalDateTime.now());
        repo.save(log);
    }

    public void logLogout(Long userId) {
        SessionLog lastLog = repo.findTopByUserIdOrderByLoginTimeDesc(userId);
        if (lastLog != null && lastLog.getLogoutTime() == null) {
            lastLog.setLogoutTime(LocalDateTime.now());
            repo.save(lastLog);
        }
    }

    public List<SessionLog> getAllLogs() {
        return repo.findAll();
    }
}

