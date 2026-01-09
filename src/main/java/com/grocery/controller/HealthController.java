package com.grocery.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    @Autowired
    private DataSource dataSource;

    @GetMapping("/database")
    public ResponseEntity<?> checkDatabaseConnection() {
        try (Connection connection = dataSource.getConnection()) {
            if (connection.isValid(2)) {
                return ResponseEntity.ok()
                    .body("Database connection successful! " +
                          "Connected to: " + connection.getCatalog() +
                          ", URL: " + connection.getMetaData().getURL());
            }
        } catch (SQLException e) {
            return ResponseEntity.status(500)
                .body("Database connection failed: " + e.getMessage());
        }
        return ResponseEntity.status(500).body("Database connection check failed");
    }

    @GetMapping("/app")
    public ResponseEntity<?> checkApplicationHealth() {
        return ResponseEntity.ok("Application is running successfully");
    }
}
