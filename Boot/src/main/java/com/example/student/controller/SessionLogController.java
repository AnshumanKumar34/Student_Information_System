package com.example.student.controller;

import com.example.student.entity.SessionLog;
import com.example.student.service.SessionLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
public class SessionLogController {

    private final SessionLogService service;

    @PostMapping("/login")
    public void logLogin(@RequestParam Long userId, @RequestParam String role) {
        service.logLogin(userId, role);
    }

    @PostMapping("/logout")
    public void logLogout(@RequestParam Long userId) {
        service.logLogout(userId);
    }

    @GetMapping
    public List<SessionLog> getAllLogs() {
        return service.getAllLogs();
    }
}

