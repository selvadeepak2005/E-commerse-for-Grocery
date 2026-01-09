package com.grocery.repository;

import com.grocery.entity.Product;
import com.grocery.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByCategoryId(Long categoryId);
    
    List<Product> findByCategory(Category category);
    
    List<Product> findByNameContainingIgnoreCase(String name);
    
    List<Product> findByIsAvailableTrue();
    
    List<Product> findByCategoryIdAndIsAvailableTrue(Long categoryId);
    
    @Query("SELECT p FROM Product p WHERE p.stockQuantity > 0")
    List<Product> findAvailableProducts();
    
    @Query("SELECT p FROM Product p WHERE p.category.id = :categoryId AND p.stockQuantity > 0")
    List<Product> findAvailableProductsByCategory(@Param("categoryId") Long categoryId);
    
    boolean existsByName(String name);
}
