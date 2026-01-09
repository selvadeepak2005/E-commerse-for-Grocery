package com.grocery.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;
import java.util.List;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @Autowired
    private EntityManager entityManager;

    @GetMapping("/tables")
    public ResponseEntity<?> testDatabaseTables() {
        try {
            Query query = entityManager.createNativeQuery("SHOW TABLES");
            @SuppressWarnings("unchecked")
            List<String> tables = query.getResultList();
            return ResponseEntity.ok("Database tables: " + tables);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error accessing tables: " + e.getMessage());
        }
    }

    @GetMapping("/categories")
    public ResponseEntity<?> testCategoriesTable() {
        try {
            Query query = entityManager.createNativeQuery("SELECT COUNT(*) FROM categories");
            Object result = query.getSingleResult();
            return ResponseEntity.ok("Categories table accessible. Count: " + result);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error accessing categories: " + e.getMessage());
        }
    }
}
