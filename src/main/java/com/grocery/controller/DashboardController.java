package com.grocery.controller;

import com.grocery.entity.Order;
import com.grocery.repository.ProductRepository;
import com.grocery.repository.OrderRepository;
import com.grocery.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // Total products
        long totalProducts = productRepository.count();
        stats.put("totalProducts", totalProducts);
        
        // Total orders
        long totalOrders = orderRepository.count();
        stats.put("totalOrders", totalOrders);
        
        // Total revenue (sum of all delivered orders)
        List<Order> deliveredOrders = orderRepository.findByStatus("DELIVERED");
        double totalRevenue = deliveredOrders.stream()
                .mapToDouble(Order::getTotalAmount)
                .sum();
        stats.put("totalRevenue", totalRevenue);
        
        // Total customers
        long totalCustomers = userRepository.count();
        stats.put("totalCustomers", totalCustomers);
        
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/recent-orders")
    public ResponseEntity<List<Order>> getRecentOrders() {
        List<Order> recentOrders = orderRepository.findTop10ByOrderByOrderDateDesc();
        return ResponseEntity.ok(recentOrders);
    }
}
