-- Sample Data for Grocery Website Database
-- Run this after creating the schema to populate with test data

USE grocery_db;

-- Insert Categories
INSERT INTO categories (name, description, image_url) VALUES
('Fruits & Vegetables', 'Fresh fruits and vegetables from local farms', '/images/categories/fruits-veg.jpg'),
('Dairy & Eggs', 'Fresh dairy products and eggs', '/images/categories/dairy-eggs.jpg'),
('Bakery', 'Fresh bread, cakes, and pastries', '/images/categories/bakery.jpg'),
('Meat & Fish', 'Fresh meat and seafood', '/images/categories/meat-fish.jpg'),
('Pantry Staples', 'Rice, flour, oils, and other essentials', '/images/categories/pantry.jpg'),
('Beverages', 'Juices, soft drinks, and other beverages', '/images/categories/beverages.jpg'),
('Snacks', 'Chips, cookies, and other snacks', '/images/categories/snacks.jpg'),
('Frozen Foods', 'Frozen vegetables, meats, and ready-to-eat meals', '/images/categories/frozen.jpg');

-- Insert Products
INSERT INTO products (name, description, price, image_url, stock_quantity, is_available, category_id) VALUES
-- Fruits & Vegetables
('Fresh Apples', 'Crisp and sweet red apples, perfect for snacking', 89.99, '/images/products/apples.jpg', 150, TRUE, 1),
('Organic Bananas', 'Ripe organic bananas rich in potassium', 49.99, '/images/products/bananas.jpg', 200, TRUE, 1),
('Fresh Tomatoes', 'Juicy red tomatoes for salads and cooking', 39.99, '/images/products/tomatoes.jpg', 120, TRUE, 1),
('Spinach', 'Fresh green spinach leaves', 29.99, '/images/products/spinach.jpg', 80, TRUE, 1),
('Carrots', 'Crunchy orange carrots', 24.99, '/images/products/carrots.jpg', 100, TRUE, 1),

-- Dairy & Eggs
('Fresh Milk', '1L of fresh whole milk', 55.00, '/images/products/milk.jpg', 50, TRUE, 2),
('Greek Yogurt', 'Creamy Greek yogurt 500g', 120.00, '/images/products/yogurt.jpg', 40, TRUE, 2),
('Farm Fresh Eggs', 'Dozen farm-fresh eggs', 85.00, '/images/products/eggs.jpg', 60, TRUE, 2),
('Cheddar Cheese', 'Aged cheddar cheese 200g', 180.00, '/images/products/cheddar.jpg', 30, TRUE, 2),
('Butter', 'Salted butter 250g', 95.00, '/images/products/butter.jpg', 45, TRUE, 2),

-- Bakery
('Whole Wheat Bread', 'Freshly baked whole wheat bread', 65.00, '/images/products/bread.jpg', 35, TRUE, 3),
('Croissants', 'Buttery French croissants (pack of 6)', 150.00, '/images/products/croissants.jpg', 25, TRUE, 3),
('Chocolate Cake', 'Decadent chocolate cake 500g', 350.00, '/images/products/chocolate-cake.jpg', 15, TRUE, 3),
('Bagels', 'Fresh bagels (pack of 6)', 110.00, '/images/products/bagels.jpg', 30, TRUE, 3),

-- Meat & Fish
('Chicken Breast', 'Boneless chicken breast 1kg', 280.00, '/images/products/chicken.jpg', 40, TRUE, 4),
('Salmon Fillet', 'Fresh salmon fillet 500g', 450.00, '/images/products/salmon.jpg', 25, TRUE, 4),
('Ground Beef', 'Lean ground beef 500g', 320.00, '/images/products/beef.jpg', 35, TRUE, 4),
('Pork Chops', 'Fresh pork chops 1kg', 380.00, '/images/products/pork.jpg', 20, TRUE, 4),

-- Pantry Staples
('Basmati Rice', 'Premium basmati rice 5kg', 450.00, '/images/products/rice.jpg', 50, TRUE, 5),
('Olive Oil', 'Extra virgin olive oil 1L', 680.00, '/images/products/olive-oil.jpg', 30, TRUE, 5),
('All-Purpose Flour', 'Wheat flour 2kg', 120.00, '/images/products/flour.jpg', 40, TRUE, 5),
('Sugar', 'White sugar 1kg', 55.00, '/images/products/sugar.jpg', 60, TRUE, 5),
('Salt', 'Iodized salt 1kg', 25.00, '/images/products/salt.jpg', 80, TRUE, 5),

-- Beverages
('Orange Juice', 'Fresh orange juice 1L', 140.00, '/images/products/orange-juice.jpg', 45, TRUE, 6),
('Mineral Water', 'Mineral water pack of 12 bottles', 180.00, '/images/products/water.jpg', 35, TRUE, 6),
('Green Tea', 'Green tea bags 50 count', 220.00, '/images/products/green-tea.jpg', 40, TRUE, 6),
('Coffee Beans', 'Premium coffee beans 500g', 550.00, '/images/products/coffee.jpg', 25, TRUE, 6),

-- Snacks
('Potato Chips', 'Potato chips 150g', 75.00, '/images/products/chips.jpg', 60, TRUE, 7),
('Chocolate Cookies', 'Chocolate chip cookies 200g', 125.00, '/images/products/cookies.jpg', 45, TRUE, 7),
('Mixed Nuts', 'Mixed nuts 250g', 280.00, '/images/products/nuts.jpg', 30, TRUE, 7),
('Popcorn', 'Microwave popcorn pack of 3', 95.00, '/images/products/popcorn.jpg', 50, TRUE, 7),

-- Frozen Foods
('Frozen Peas', 'Frozen green peas 500g', 85.00, '/images/products/frozen-peas.jpg', 40, TRUE, 8),
('Frozen Pizza', 'Margherita pizza 400g', 220.00, '/images/products/frozen-pizza.jpg', 30, TRUE, 8),
('Ice Cream', 'Vanilla ice cream 1L', 180.00, '/images/products/ice-cream.jpg', 35, TRUE, 8),
('Frozen Berries', 'Mixed berries 300g', 250.00, '/images/products/frozen-berries.jpg', 25, TRUE, 8);

-- Insert Users
INSERT INTO users (first_name, last_name, email, phone_number, password, address, role) VALUES
('John', 'Doe', 'john.doe@example.com', '9876543210', '$2a$10$YourHashedPasswordHere', '123 Main St, Bangalore, Karnataka 560001', 'USER'),
('Jane', 'Smith', 'jane.smith@example.com', '9876543211', '$2a$10$YourHashedPasswordHere', '456 Oak Avenue, Mumbai, Maharashtra 400001', 'USER'),
('Admin', 'User', 'admin@grocery.com', '9876543212', '$2a$10$YourHashedPasswordHere', '789 Admin Road, Delhi, Delhi 110001', 'ADMIN'),
('Alice', 'Johnson', 'alice.j@example.com', '9876543213', '$2a$10$YourHashedPasswordHere', '321 Pine Street, Chennai, Tamil Nadu 600001', 'USER'),
('Bob', 'Williams', 'bob.w@example.com', '9876543214', '$2a$10$YourHashedPasswordHere', '654 Maple Drive, Kolkata, West Bengal 700001', 'USER');

-- Insert Carts (one for each user)
INSERT INTO carts (user_id) VALUES
(1), (2), (3), (4), (5);

-- Insert Cart Items (sample shopping carts)
INSERT INTO cart_items (cart_id, product_id, quantity, price, total_price) VALUES
-- John's cart
(1, 1, 2, 89.99, 179.98),
(1, 7, 1, 55.00, 55.00),
(1, 18, 1, 450.00, 450.00),

-- Jane's cart
(2, 2, 3, 49.99, 149.97),
(2, 12, 1, 65.00, 65.00),
(2, 25, 2, 140.00, 280.00),

-- Alice's cart
(4, 3, 1, 39.99, 39.99),
(4, 9, 2, 120.00, 240.00),
(4, 22, 1, 680.00, 680.00);

-- Insert Orders
INSERT INTO orders (user_id, order_number, total_amount, status, delivery_address, payment_method, order_date, delivery_date) VALUES
(1, 'ORD2024010001', 684.98, 'DELIVERED', '123 Main St, Bangalore, Karnataka 560001', 'Credit Card', '2024-01-15 10:30:00', '2024-01-16 15:00:00'),
(2, 'ORD2024010002', 494.97, 'OUT_FOR_DELIVERY', '456 Oak Avenue, Mumbai, Maharashtra 400001', 'Debit Card', '2024-01-16 14:20:00', '2024-01-17 12:00:00'),
(4, 'ORD2024010003', 959.99, 'CONFIRMED', '321 Pine Street, Chennai, Tamil Nadu 600001', 'UPI', '2024-01-17 09:15:00', '2024-01-18 18:00:00'),
(5, 'ORD2024010004', 325.00, 'PREPARING', '654 Maple Drive, Kolkata, West Bengal 700001', 'Cash on Delivery', '2024-01-17 16:45:00', '2024-01-19 14:00:00');

-- Insert Order Items
INSERT INTO order_items (order_id, product_id, product_name, quantity, price, total_price, product_image) VALUES
-- Order 1 items
(1, 1, 'Fresh Apples', 2, 89.99, 179.98, '/images/products/apples.jpg'),
(1, 7, 'Fresh Milk', 1, 55.00, 55.00, '/images/products/milk.jpg'),
(1, 18, 'Basmati Rice', 1, 450.00, 450.00, '/images/products/rice.jpg'),

-- Order 2 items
(2, 2, 'Organic Bananas', 3, 49.99, 149.97, '/images/products/bananas.jpg'),
(2, 12, 'Whole Wheat Bread', 1, 65.00, 65.00, '/images/products/bread.jpg'),
(2, 25, 'Orange Juice', 2, 140.00, 280.00, '/images/products/orange-juice.jpg'),

-- Order 3 items
(3, 3, 'Fresh Tomatoes', 1, 39.99, 39.99, '/images/products/tomatoes.jpg'),
(3, 9, 'Greek Yogurt', 2, 120.00, 240.00, '/images/products/yogurt.jpg'),
(3, 22, 'Olive Oil', 1, 680.00, 680.00, '/images/products/olive-oil.jpg'),

-- Order 4 items
(4, 4, 'Spinach', 2, 29.99, 59.98, '/images/products/spinach.jpg'),
(4, 13, 'Croissants', 1, 150.00, 150.00, '/images/products/croissants.jpg'),
(4, 26, 'Mineral Water', 1, 180.00, 180.00, '/images/products/water.jpg');

-- Display sample data summary
SELECT 'Categories' as table_name, COUNT(*) as record_count FROM categories
UNION ALL
SELECT 'Products', COUNT(*) FROM products
UNION ALL
SELECT 'Users', COUNT(*) FROM users
UNION ALL
SELECT 'Carts', COUNT(*) FROM carts
UNION ALL
SELECT 'Cart Items', COUNT(*) FROM cart_items
UNION ALL
SELECT 'Orders', COUNT(*) FROM orders
UNION ALL
SELECT 'Order Items', COUNT(*) FROM order_items;

-- Show some sample data
SELECT 'Sample Categories:' as info;
SELECT * FROM categories LIMIT 3;

SELECT 'Sample Products:' as info;
SELECT p.name, p.price, c.name as category FROM products p JOIN categories c ON p.category_id = c.id LIMIT 5;

SELECT 'Sample Orders:' as info;
SELECT o.order_number, u.first_name, u.last_name, o.total_amount, o.status FROM orders o JOIN users u ON o.user_id = u.id LIMIT 3;
