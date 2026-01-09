package com.grocery.config;

import com.grocery.entity.Category;
import com.grocery.entity.User;
import com.grocery.entity.Product;
import com.grocery.repository.CategoryRepository;
import com.grocery.repository.UserRepository;
import com.grocery.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public DataInitializer(CategoryRepository categoryRepository, 
                        UserRepository userRepository, 
                        PasswordEncoder passwordEncoder) {
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    @Override
    public void run(String... args) throws Exception {
        initializeCategories();
        initializeSampleProducts();
        initializeAdminUser();
    }
    
    private void initializeCategories() {
        if (categoryRepository.count() == 0) {
            // Create grocery categories
            Category dairy = new Category();
            dairy.setName("Dairy Products");
            dairy.setDescription("Milk, cheese, yogurt, and other dairy products");
            dairy.setImageUrl("/images/dairy.jpg");
            categoryRepository.save(dairy);
            
            Category snacks = new Category();
            snacks.setName("Snacks");
            snacks.setDescription("Chips, cookies, nuts, and other snack items");
            snacks.setImageUrl("/images/snacks.jpg");
            categoryRepository.save(snacks);
            
            Category spices = new Category();
            spices.setName("Spices & Herbs");
            spices.setDescription("Spices, herbs, and seasonings for cooking");
            spices.setImageUrl("/images/spices.jpg");
            categoryRepository.save(spices);
            
            Category fruits = new Category();
            fruits.setName("Fresh Fruits");
            fruits.setDescription("Fresh and seasonal fruits");
            fruits.setImageUrl("/images/fruits.jpg");
            categoryRepository.save(fruits);
            
            Category vegetables = new Category();
            vegetables.setName("Vegetables");
            vegetables.setDescription("Fresh vegetables and greens");
            vegetables.setImageUrl("/images/vegetables.jpg");
            categoryRepository.save(vegetables);
            
            Category grains = new Category();
            grains.setName("Grains & Cereals");
            grains.setDescription("Rice, wheat, oats, and other grains");
            grains.setImageUrl("/images/grains.jpg");
            categoryRepository.save(grains);
            
            Category beverages = new Category();
            beverages.setName("Beverages");
            beverages.setDescription("Juices, soft drinks, tea, and coffee");
            beverages.setImageUrl("/images/beverages.jpg");
            categoryRepository.save(beverages);
            
            Category cleaning = new Category();
            cleaning.setName("Cleaning Supplies");
            cleaning.setDescription("Household cleaning and hygiene products");
            cleaning.setImageUrl("/images/cleaning.jpg");
            categoryRepository.save(cleaning);
            
            System.out.println("Initialized categories successfully!");
        }
    }
    
    private void initializeSampleProducts() {
        if (productRepository.count() == 0) {
            // Get categories
            Category fruits = categoryRepository.findByName("Fresh Fruits").orElse(null);
            Category vegetables = categoryRepository.findByName("Vegetables").orElse(null);
            Category grains = categoryRepository.findByName("Grains & Cereals").orElse(null);
            Category beverages = categoryRepository.findByName("Beverages").orElse(null);
            
            // Add sample products
            if (fruits != null) {
                Product apples = new Product();
                apples.setName("Fresh Red Apples");
                apples.setDescription("Crispy and sweet red apples from Kashmir");
                apples.setPrice(new BigDecimal("120.00"));
                apples.setImageUrl("https://picsum.photos/seed/apples/300/200");
                apples.setStockQuantity(50);
                apples.setIsAvailable(true);
                apples.setCategory(fruits);
                productRepository.save(apples);
                
                Product bananas = new Product();
                bananas.setName("Organic Bananas");
                bananas.setDescription("Ripe organic bananas, perfect for smoothies");
                bananas.setPrice(new BigDecimal("60.00"));
                bananas.setImageUrl("https://picsum.photos/seed/bananas/300/200");
                bananas.setStockQuantity(100);
                bananas.setIsAvailable(true);
                bananas.setCategory(fruits);
                productRepository.save(bananas);
                
                Product oranges = new Product();
                oranges.setName("Fresh Oranges");
                oranges.setDescription("Juicy and sweet oranges");
                oranges.setPrice(new BigDecimal("80.00"));
                oranges.setImageUrl("https://picsum.photos/seed/oranges/300/200");
                oranges.setStockQuantity(75);
                oranges.setIsAvailable(true);
                oranges.setCategory(fruits);
                productRepository.save(oranges);
            }
            
            if (vegetables != null) {
                Product tomatoes = new Product();
                tomatoes.setName("Fresh Tomatoes");
                tomatoes.setDescription("Ripe and fresh tomatoes");
                tomatoes.setPrice(new BigDecimal("40.00"));
                tomatoes.setImageUrl("https://picsum.photos/seed/tomatoes/300/200");
                tomatoes.setStockQuantity(60);
                tomatoes.setIsAvailable(true);
                tomatoes.setCategory(vegetables);
                productRepository.save(tomatoes);
                
                Product potatoes = new Product();
                potatoes.setName("Fresh Potatoes");
                potatoes.setDescription("Fresh farm potatoes");
                potatoes.setPrice(new BigDecimal("30.00"));
                potatoes.setImageUrl("https://picsum.photos/seed/potatoes/300/200");
                potatoes.setStockQuantity(200);
                potatoes.setIsAvailable(true);
                potatoes.setCategory(vegetables);
                productRepository.save(potatoes);
                
                Product onions = new Product();
                onions.setName("Red Onions");
                onions.setDescription("Fresh red onions");
                onions.setPrice(new BigDecimal("50.00"));
                onions.setImageUrl("https://picsum.photos/seed/onions/300/200");
                onions.setStockQuantity(80);
                onions.setIsAvailable(true);
                onions.setCategory(vegetables);
                productRepository.save(onions);
            }
            
            if (grains != null) {
                Product rice = new Product();
                rice.setName("Basmati Rice");
                rice.setDescription("Premium basmati rice");
                rice.setPrice(new BigDecimal("150.00"));
                rice.setImageUrl("https://picsum.photos/seed/rice/300/200");
                rice.setStockQuantity(100);
                rice.setIsAvailable(true);
                rice.setCategory(grains);
                productRepository.save(rice);
                
                Product wheat = new Product();
                wheat.setName("Whole Wheat Flour");
                wheat.setDescription("Fresh whole wheat flour");
                wheat.setPrice(new BigDecimal("80.00"));
                wheat.setImageUrl("https://picsum.photos/seed/flour/300/200");
                wheat.setStockQuantity(60);
                wheat.setIsAvailable(true);
                wheat.setCategory(grains);
                productRepository.save(wheat);
            }
            
            if (beverages != null) {
                Product milk = new Product();
                milk.setName("Fresh Milk");
                milk.setDescription("Pure cow milk");
                milk.setPrice(new BigDecimal("55.00"));
                milk.setImageUrl("https://picsum.photos/seed/milk/300/200");
                milk.setStockQuantity(40);
                milk.setIsAvailable(true);
                milk.setCategory(beverages);
                productRepository.save(milk);
            }
            
            System.out.println("Initialized sample products successfully!");
        }
    }
    
    private void initializeAdminUser() {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@grocery.com");
            admin.setPhoneNumber("1234567890");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setAddress("Admin Address");
            admin.setRole(User.Role.ADMIN);
            
            userRepository.save(admin);
            
            System.out.println("Initialized admin user successfully!");
            System.out.println("Admin Email: admin@grocery.com");
            System.out.println("Admin Password: admin123");
        }
    }
}
