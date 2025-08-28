package com.example.student.repository;

import com.example.student.entity.SessionLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionLogRepository extends JpaRepository<SessionLog, Long> {
    SessionLog findTopByUserIdOrderByLoginTimeDesc(Long userId);
}

