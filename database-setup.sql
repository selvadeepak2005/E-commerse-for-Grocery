-- Grocery Website Database Setup
-- Run this script in MySQL to create the database and initial setup

-- Create database
CREATE DATABASE IF NOT EXISTS grocery_db;

-- Use the database
USE grocery_db;

-- Users table will be created automatically by JPA
-- Orders table will be created automatically by JPA  
-- Order_items table will be created automatically by JPA

-- Sample data for testing (optional)
-- Note: These inserts are for reference - the actual tables will be created by Spring Boot JPA

/*
-- Sample User Insert (for reference)
INSERT INTO users (first_name, last_name, email, phone_number, password, address, created_at) 
VALUES ('John', 'Doe', 'john.doe@example.com', '9876543210', 'password123', '123 Main St, City, State', NOW());

-- Sample Order Insert (for reference)  
INSERT INTO orders (user_id, order_number, total_amount, status, delivery_address, payment_method, order_date)
VALUES (1, 'ORD1234567890', 299.99, 'PENDING', '123 Main St, City, State', 'Credit Card', NOW());

-- Sample Order Item Insert (for reference)
INSERT INTO order_items (order_id, product_name, quantity, price, total_price, product_image)
VALUES (1, 'Fresh Apples', 2, 49.99, 99.98, 'apple.jpg');
*/

-- Show created tables
SHOW TABLES;
