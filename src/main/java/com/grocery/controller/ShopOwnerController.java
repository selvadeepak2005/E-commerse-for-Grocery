package com.grocery.controller;

import com.grocery.entity.Product;
import com.grocery.entity.Order;
import com.grocery.entity.User;
import com.grocery.repository.ProductRepository;
import com.grocery.repository.OrderRepository;
import com.grocery.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/shop-owner")
@PreAuthorize("hasRole('ADMIN')")
public class ShopOwnerController {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    // Dashboard endpoints
    @GetMapping("/dashboard/stats")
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
                .mapToDouble(order -> order.getTotalAmount().doubleValue())
                .sum();
        stats.put("totalRevenue", totalRevenue);
        
        // Total customers
        long totalCustomers = userRepository.count();
        stats.put("totalCustomers", totalCustomers);
        
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/dashboard/recent-orders")
    public ResponseEntity<List<Order>> getRecentOrders() {
        List<Order> recentOrders = orderRepository.findTop10ByOrderByOrderDateDesc();
        return ResponseEntity.ok(recentOrders);
    }
    
    // Product management endpoints
    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return ResponseEntity.ok(products);
    }
    
    @PostMapping("/products")
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        Product savedProduct = productRepository.save(product);
        return ResponseEntity.ok(savedProduct);
    }
    
    @PutMapping("/products/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product productDetails) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (!productOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        Product product = productOptional.get();
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setImageUrl(productDetails.getImageUrl());
        product.setStockQuantity(productDetails.getStockQuantity());
        product.setIsAvailable(productDetails.getIsAvailable());
        product.setCategory(productDetails.getCategory());
        
        Product updatedProduct = productRepository.save(product);
        return ResponseEntity.ok(updatedProduct);
    }
    
    @DeleteMapping("/products/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        if (!productRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        productRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
    
    // Price list management endpoints
    @GetMapping("/price-list")
    public ResponseEntity<List<Product>> getPriceList() {
        List<Product> products = productRepository.findAll();
        return ResponseEntity.ok(products);
    }
    
    @PutMapping("/price-list/{id}")
    public ResponseEntity<Product> updateProductPrice(@PathVariable Long id, @RequestBody Map<String, Object> priceUpdate) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (!productOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        Product product = productOptional.get();
        if (priceUpdate.containsKey("price")) {
            product.setPrice(java.math.BigDecimal.valueOf(((Number) priceUpdate.get("price")).doubleValue()));
        }
        if (priceUpdate.containsKey("cost")) {
            // Assuming cost is stored in description or another field
            // For now, we'll update the description with cost info
            String currentDescription = product.getDescription() != null ? product.getDescription() : "";
            product.setDescription(currentDescription + " | Cost: $" + priceUpdate.get("cost"));
        }
        
        Product updatedProduct = productRepository.save(product);
        return ResponseEntity.ok(updatedProduct);
    }
    
    @PostMapping("/price-list/bulk-update")
    public ResponseEntity<List<Product>> bulkPriceUpdate(@RequestBody List<Map<String, Object>> priceUpdates) {
        // This would handle bulk price updates
        // For now, return empty list as placeholder
        return ResponseEntity.ok(List.of());
    }
    
    // Order management endpoints
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderRepository.findAll();
        return ResponseEntity.ok(orders);
    }
    
    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Optional<Order> orderOptional = orderRepository.findById(id);
        if (!orderOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(orderOptional.get());
    }
    
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        Optional<Order> orderOptional = orderRepository.findById(id);
        if (!orderOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        Order order = orderOptional.get();
        try {
            Order.OrderStatus newStatus = Order.OrderStatus.valueOf(statusUpdate.get("status").toUpperCase());
            order.setStatus(newStatus);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
        
        Order updatedOrder = orderRepository.save(order);
        return ResponseEntity.ok(updatedOrder);
    }
    
    // Customer management endpoints
    @GetMapping("/customers")
    public ResponseEntity<List<User>> getAllCustomers() {
        List<User> customers = userRepository.findByRole("USER");
        return ResponseEntity.ok(customers);
    }
    
    @GetMapping("/customers/{id}")
    public ResponseEntity<User> getCustomerById(@PathVariable Long id) {
        Optional<User> customerOptional = userRepository.findById(id);
        if (!customerOptional.isPresent() || !"USER".equals(customerOptional.get().getRole())) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(customerOptional.get());
    }
    
    // Profile management endpoints
    @GetMapping("/profile")
    public ResponseEntity<User> getShopOwnerProfile() {
        // This would get the current authenticated shop owner
        // For now, return the admin user
        Optional<User> adminOptional = userRepository.findByEmail("admin@grocery.com");
        if (!adminOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(adminOptional.get());
    }
    
    @PutMapping("/profile")
    public ResponseEntity<User> updateShopOwnerProfile(@RequestBody User profileDetails) {
        // This would update the current authenticated shop owner profile
        // For now, update the admin user
        Optional<User> adminOptional = userRepository.findByEmail("admin@grocery.com");
        if (!adminOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        User admin = adminOptional.get();
        admin.setFirstName(profileDetails.getFirstName());
        admin.setLastName(profileDetails.getLastName());
        admin.setPhoneNumber(profileDetails.getPhoneNumber());
        admin.setAddress(profileDetails.getAddress());
        
        User updatedAdmin = userRepository.save(admin);
        return ResponseEntity.ok(updatedAdmin);
    }
    
    // Export endpoints
    @GetMapping("/export/products")
    public ResponseEntity<String> exportProducts() {
        List<Product> products = productRepository.findAll();
        
        StringBuilder csv = new StringBuilder();
        csv.append("Name,Category,Price,Stock,Available\n");
        
        for (Product product : products) {
            csv.append(product.getName()).append(",");
            csv.append("Category").append(",");            csv.append(product.getPrice()).append(",");
            csv.append(product.getStockQuantity()).append(",");
            csv.append(product.getIsAvailable() ? "Yes" : "No").append("\n");
        }
        
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=products.csv")
                .header("Content-Type", "text/csv")
                .body(csv.toString());
    }
    
    @GetMapping("/export/price-list")
    public ResponseEntity<String> exportPriceList() {
        List<Product> products = productRepository.findAll();
        
        StringBuilder csv = new StringBuilder();
        csv.append("Product,Category,Price,Cost,Margin,Stock\n");
        
        for (Product product : products) {
            csv.append(product.getName()).append(",");
            csv.append("Category").append(",");
            csv.append(product.getPrice()).append(",");
            csv.append("0.00").append(","); // Cost placeholder
            csv.append("0%").append(","); // Margin placeholder
            csv.append(product.getStockQuantity()).append("\n");
        }
        
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=price-list.csv")
                .header("Content-Type", "text/csv")
                .body(csv.toString());
    }
}
