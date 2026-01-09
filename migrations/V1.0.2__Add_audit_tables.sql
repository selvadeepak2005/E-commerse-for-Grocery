-- Migration V1.0.2: Add Audit Tables
-- This migration adds audit tables for tracking changes to key entities

USE grocery_db;

-- User audit table
CREATE TABLE user_audit (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    operation_type ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    old_values JSON,
    new_values JSON,
    changed_by BIGINT,
    changed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    reason VARCHAR(500),
    INDEX idx_user_audit_user_id (user_id),
    INDEX idx_user_audit_operation (operation_type),
    INDEX idx_user_audit_changed_at (changed_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product audit table
CREATE TABLE product_audit (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    operation_type ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    old_values JSON,
    new_values JSON,
    changed_by BIGINT,
    changed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    reason VARCHAR(500),
    INDEX idx_product_audit_product_id (product_id),
    INDEX idx_product_audit_operation (operation_type),
    INDEX idx_product_audit_changed_at (changed_at),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order audit table
CREATE TABLE order_audit (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    operation_type ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    old_values JSON,
    new_values JSON,
    changed_by BIGINT,
    changed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    reason VARCHAR(500),
    INDEX idx_order_audit_order_id (order_id),
    INDEX idx_order_audit_operation (operation_type),
    INDEX idx_order_audit_changed_at (changed_at),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Login audit table
CREATE TABLE login_audit (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    email VARCHAR(100) NOT NULL,
    login_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    user_agent TEXT,
    login_status ENUM('SUCCESS', 'FAILURE') NOT NULL,
    failure_reason VARCHAR(200),
    INDEX idx_login_audit_user_id (user_id),
    INDEX idx_login_audit_email (email),
    INDEX idx_login_audit_login_time (login_time),
    INDEX idx_login_audit_status (login_status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create triggers for user audit
DELIMITER //
CREATE TRIGGER user_insert_audit
AFTER INSERT ON users
FOR EACH ROW
BEGIN
    INSERT INTO user_audit (user_id, operation_type, new_values, changed_by, reason)
    VALUES (NEW.id, 'INSERT', JSON_OBJECT(
        'id', NEW.id,
        'first_name', NEW.first_name,
        'last_name', NEW.last_name,
        'email', NEW.email,
        'phone_number', NEW.phone_number,
        'address', NEW.address,
        'role', NEW.role,
        'created_at', NEW.created_at
    ), NEW.id, 'User registration');
END//
DELIMITER ;

DELIMITER //
CREATE TRIGGER user_update_audit
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    INSERT INTO user_audit (user_id, operation_type, old_values, new_values, changed_by, reason)
    VALUES (NEW.id, 'UPDATE', 
        JSON_OBJECT(
            'first_name', OLD.first_name,
            'last_name', OLD.last_name,
            'email', OLD.email,
            'phone_number', OLD.phone_number,
            'address', OLD.address,
            'role', OLD.role
        ),
        JSON_OBJECT(
            'first_name', NEW.first_name,
            'last_name', NEW.last_name,
            'email', NEW.email,
            'phone_number', NEW.phone_number,
            'address', NEW.address,
            'role', NEW.role
        ),
        NEW.id, 'User profile update');
END//
DELIMITER ;

-- Create trigger for product audit
DELIMITER //
CREATE TRIGGER product_insert_audit
AFTER INSERT ON products
FOR EACH ROW
BEGIN
    INSERT INTO product_audit (product_id, operation_type, new_values, changed_by, reason)
    VALUES (NEW.id, 'INSERT', JSON_OBJECT(
        'id', NEW.id,
        'name', NEW.name,
        'description', NEW.description,
        'price', NEW.price,
        'image_url', NEW.image_url,
        'stock_quantity', NEW.stock_quantity,
        'is_available', NEW.is_available,
        'category_id', NEW.category_id,
        'created_at', NEW.created_at
    ), 1, 'Product creation');
END//
DELIMITER ;

DELIMITER //
CREATE TRIGGER product_update_audit
AFTER UPDATE ON products
FOR EACH ROW
BEGIN
    INSERT INTO product_audit (product_id, operation_type, old_values, new_values, changed_by, reason)
    VALUES (NEW.id, 'UPDATE',
        JSON_OBJECT(
            'name', OLD.name,
            'description', OLD.description,
            'price', OLD.price,
            'image_url', OLD.image_url,
            'stock_quantity', OLD.stock_quantity,
            'is_available', OLD.is_available
        ),
        JSON_OBJECT(
            'name', NEW.name,
            'description', NEW.description,
            'price', NEW.price,
            'image_url', NEW.image_url,
            'stock_quantity', NEW.stock_quantity,
            'is_available', NEW.is_available
        ),
        1, 'Product update');
END//
DELIMITER ;

-- Create trigger for order status audit
DELIMITER //
CREATE TRIGGER order_update_audit
AFTER UPDATE ON orders
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO order_audit (order_id, operation_type, old_values, new_values, changed_by, reason)
        VALUES (NEW.id, 'UPDATE',
            JSON_OBJECT('status', OLD.status),
            JSON_OBJECT('status', NEW.status),
            NEW.user_id, CONCAT('Order status changed from ', OLD.status, ' to ', NEW.status));
    END IF;
END//
DELIMITER ;

-- Show created audit tables
SHOW TABLES LIKE '%audit%';

-- Display audit table structures
DESCRIBE user_audit;
DESCRIBE product_audit;
DESCRIBE order_audit;
DESCRIBE login_audit;
