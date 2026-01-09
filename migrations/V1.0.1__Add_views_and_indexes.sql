-- Migration V1.0.1: Add views and additional indexes
-- This migration adds useful views and performance indexes

USE grocery_db;

-- Create views for common queries

-- View for product details with category
CREATE OR REPLACE VIEW product_details AS
SELECT 
    p.id,
    p.name,
    p.description,
    p.price,
    p.image_url,
    p.stock_quantity,
    p.is_available,
    p.category_id,
    c.name as category_name,
    c.description as category_description,
    p.created_at,
    p.updated_at
FROM products p
LEFT JOIN categories c ON p.category_id = c.id;

-- View for order summary with user details
CREATE OR REPLACE VIEW order_summary AS
SELECT 
    o.id,
    o.order_number,
    o.total_amount,
    o.status,
    o.delivery_address,
    o.payment_method,
    o.order_date,
    o.delivery_date,
    u.first_name,
    u.last_name,
    u.email,
    u.phone_number,
    COUNT(oi.id) as item_count
FROM orders o
INNER JOIN users u ON o.user_id = u.id
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.order_number, o.total_amount, o.status, o.delivery_address, 
         o.payment_method, o.order_date, o.delivery_date, u.first_name, u.last_name, u.email, u.phone_number;

-- View for cart summary with product details
CREATE OR REPLACE VIEW cart_summary AS
SELECT 
    c.id as cart_id,
    c.user_id,
    u.first_name,
    u.last_name,
    u.email,
    COUNT(ci.id) as item_count,
    COALESCE(SUM(ci.total_price), 0) as cart_total,
    c.created_at,
    c.updated_at
FROM carts c
INNER JOIN users u ON c.user_id = u.id
LEFT JOIN cart_items ci ON c.id = ci.cart_id
GROUP BY c.id, c.user_id, u.first_name, u.last_name, u.email, c.created_at, c.updated_at;

-- View for popular products (based on order quantities)
CREATE OR REPLACE VIEW popular_products AS
SELECT 
    p.id,
    p.name,
    p.price,
    c.name as category_name,
    COALESCE(SUM(oi.quantity), 0) as total_ordered,
    COUNT(DISTINCT o.id) as order_count
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN order_items oi ON p.id = oi.product_id
LEFT JOIN orders o ON oi.order_id = o.id
GROUP BY p.id, p.name, p.price, c.name
ORDER BY total_ordered DESC;

-- Add additional performance indexes
CREATE INDEX IF NOT EXISTS idx_products_name_fulltext ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_product ON order_items(order_id, product_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_cart_product ON cart_items(cart_id, product_id);
CREATE INDEX IF NOT EXISTS idx_users_role_created ON users(role, created_at);

-- Add composite index for product search
CREATE INDEX IF NOT EXISTS idx_products_search ON products(name, category_id, is_available);

-- Add index for order tracking
CREATE INDEX IF NOT EXISTS idx_orders_tracking ON orders(order_date, status, delivery_date);
