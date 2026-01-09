package com.grocery.controller;

import com.grocery.entity.Cart;
import com.grocery.entity.CartItem;
import com.grocery.entity.Product;
import com.grocery.entity.User;
import com.grocery.repository.CartRepository;
import com.grocery.repository.CartItemRepository;
import com.grocery.repository.ProductRepository;
import com.grocery.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
@PreAuthorize("hasRole('USER')")
public class CartController {
    
    @Autowired
    private CartRepository cartRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @GetMapping
    public ResponseEntity<Cart> getUserCart(@RequestParam Long userId) {
        Optional<Cart> cartOptional = cartRepository.findByUserId(userId);
        if (!cartOptional.isPresent()) {
            // Create new cart for user
            Optional<User> userOptional = userRepository.findById(userId);
            if (!userOptional.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            Cart newCart = new Cart(userOptional.get());
            Cart savedCart = cartRepository.save(newCart);
            return ResponseEntity.ok(savedCart);
        }
        return ResponseEntity.ok(cartOptional.get());
    }
    
    @PostMapping("/items")
    public ResponseEntity<CartItem> addToCart(@Valid @RequestBody CartItemRequest request) {
        // Validate user exists
        Optional<User> userOptional = userRepository.findById(request.getUserId());
        if (!userOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        // Validate product exists
        Optional<Product> productOptional = productRepository.findById(request.getProductId());
        if (!productOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        Product product = productOptional.get();
        
        // Check if product is available and has sufficient stock
        if (!product.getIsAvailable() || product.getStockQuantity() < request.getQuantity()) {
            return ResponseEntity.badRequest().build();
        }
        
        // Get or create user's cart
        Cart cart = cartRepository.findByUserId(request.getUserId())
                .orElseGet(() -> cartRepository.save(new Cart(userOptional.get())));
        
        // Check if item already exists in cart
        Optional<CartItem> existingItemOptional = cartItemRepository
                .findByCartIdAndProductId(cart.getId(), request.getProductId());
        
        CartItem cartItem;
        if (existingItemOptional.isPresent()) {
            // Update existing item quantity
            cartItem = existingItemOptional.get();
            int newQuantity = cartItem.getQuantity() + request.getQuantity();
            
            // Check stock availability
            if (product.getStockQuantity() < newQuantity) {
                return ResponseEntity.badRequest().build();
            }
            
            cartItem.setQuantity(newQuantity);
        } else {
            // Create new cart item
            cartItem = new CartItem(cart, product, request.getQuantity());
        }
        
        CartItem savedCartItem = cartItemRepository.save(cartItem);
        return ResponseEntity.ok(savedCartItem);
    }
    
    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartItem> updateCartItem(@PathVariable Long itemId, 
                                                 @Valid @RequestBody CartItemUpdateRequest request) {
        Optional<CartItem> cartItemOptional = cartItemRepository.findById(itemId);
        if (!cartItemOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        CartItem cartItem = cartItemOptional.get();
        Product product = cartItem.getProduct();
        
        // Check stock availability
        if (product.getStockQuantity() < request.getQuantity()) {
            return ResponseEntity.badRequest().build();
        }
        
        cartItem.setQuantity(request.getQuantity());
        CartItem updatedCartItem = cartItemRepository.save(cartItem);
        return ResponseEntity.ok(updatedCartItem);
    }
    
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long itemId) {
        if (!cartItemRepository.existsById(itemId)) {
            return ResponseEntity.notFound().build();
        }
        cartItemRepository.deleteById(itemId);
        return ResponseEntity.noContent().build();
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(@RequestParam Long userId) {
        Optional<Cart> cartOptional = cartRepository.findByUserId(userId);
        if (!cartOptional.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        
        Cart cart = cartOptional.get();
        cartItemRepository.deleteAll(cart.getCartItems());
        return ResponseEntity.noContent().build();
    }
    
    // DTO classes for requests
    public static class CartItemRequest {
        private Long userId;
        private Long productId;
        private Integer quantity;
        
        // Getters and setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        
        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }
        
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }
    
    public static class CartItemUpdateRequest {
        private Integer quantity;
        
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }
}
