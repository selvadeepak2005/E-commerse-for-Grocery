-- Migration V1.0.3: Add Stored Procedures
-- This migration adds stored procedures for common operations

USE grocery_db;

-- User Management Procedures

-- Procedure to create a new user
DELIMITER //
CREATE PROCEDURE sp_create_user(
    IN p_first_name VARCHAR(50),
    IN p_last_name VARCHAR(50),
    IN p_email VARCHAR(100),
    IN p_phone_number VARCHAR(20),
    IN p_password VARCHAR(255),
    IN p_address TEXT,
    IN p_role ENUM('USER', 'ADMIN'),
    OUT p_user_id BIGINT,
    OUT p_result_code INT,
    OUT p_result_message VARCHAR(255)
)
BEGIN
    DECLARE v_email_count INT;
    DECLARE v_phone_count INT;
    
    -- Validate inputs
    IF p_first_name IS NULL OR p_first_name = '' THEN
        SET p_result_code = 400;
        SET p_result_message = 'First name is required';
    ELSEIF p_last_name IS NULL OR p_last_name = '' THEN
        SET p_result_code = 400;
        SET p_result_message = 'Last name is required';
    ELSEIF p_email IS NULL OR p_email = '' THEN
        SET p_result_code = 400;
        SET p_result_message = 'Email is required';
    ELSEIF p_phone_number IS NULL OR p_phone_number = '' THEN
        SET p_result_code = 400;
        SET p_result_message = 'Phone number is required';
    ELSEIF p_password IS NULL OR p_password = '' THEN
        SET p_result_code = 400;
        SET p_result_message = 'Password is required';
    ELSE
        -- Check for duplicate email
        SELECT COUNT(*) INTO v_email_count FROM users WHERE email = p_email;
        IF v_email_count > 0 THEN
            SET p_result_code = 409;
            SET p_result_message = 'Email already exists';
        ELSE
            -- Check for duplicate phone number
            SELECT COUNT(*) INTO v_phone_count FROM users WHERE phone_number = p_phone_number;
            IF v_phone_count > 0 THEN
                SET p_result_code = 409;
                SET p_result_message = 'Phone number already exists';
            ELSE
                -- Insert new user
                INSERT INTO users (first_name, last_name, email, phone_number, password, address, role)
                VALUES (p_first_name, p_last_name, p_email, p_phone_number, p_password, p_address, COALESCE(p_role, 'USER'));
                
                SET p_user_id = LAST_INSERT_ID();
                SET p_result_code = 201;
                SET p_result_message = 'User created successfully';
            END IF;
        END IF;
    END IF;
END//
DELIMITER ;

-- Procedure to update user information
DELIMITER //
CREATE PROCEDURE sp_update_user(
    IN p_user_id BIGINT,
    IN p_first_name VARCHAR(50),
    IN p_last_name VARCHAR(50),
    IN p_email VARCHAR(100),
    IN p_phone_number VARCHAR(20),
    IN p_address TEXT,
    IN p_role ENUM('USER', 'ADMIN'),
    OUT p_result_code INT,
    OUT p_result_message VARCHAR(255)
)
BEGIN
    DECLARE v_user_count INT;
    DECLARE v_email_count INT;
    DECLARE v_phone_count INT;
    
    -- Check if user exists
    SELECT COUNT(*) INTO v_user_count FROM users WHERE id = p_user_id;
    IF v_user_count = 0 THEN
        SET p_result_code = 404;
        SET p_result_message = 'User not found';
    ELSE
        -- Check for duplicate email (excluding current user)
        SELECT COUNT(*) INTO v_email_count FROM users WHERE email = p_email AND id != p_user_id;
        IF v_email_count > 0 THEN
            SET p_result_code = 409;
            SET p_result_message = 'Email already exists';
        ELSE
            -- Check for duplicate phone number (excluding current user)
            SELECT COUNT(*) INTO v_phone_count FROM users WHERE phone_number = p_phone_number AND id != p_user_id;
            IF v_phone_count > 0 THEN
                SET p_result_code = 409;
                SET p_result_message = 'Phone number already exists';
            ELSE
                -- Update user
                UPDATE users 
                SET first_name = p_first_name,
                    last_name = p_last_name,
                    email = p_email,
                    phone_number = p_phone_number,
                    address = p_address,
                    role = p_role
                WHERE id = p_user_id;
                
                SET p_result_code = 200;
                SET p_result_message = 'User updated successfully';
            END IF;
        END IF;
    END IF;
END//
DELIMITER ;

-- Procedure to delete a user
DELIMITER //
CREATE PROCEDURE sp_delete_user(
    IN p_user_id BIGINT,
    OUT p_result_code INT,
    OUT p_result_message VARCHAR(255)
)
BEGIN
    DECLARE v_user_count INT;
    DECLARE v_order_count INT;
    
    -- Check if user exists
    SELECT COUNT(*) INTO v_user_count FROM users WHERE id = p_user_id;
    IF v_user_count = 0 THEN
        SET p_result_code = 404;
        SET p_result_message = 'User not found';
    ELSE
        -- Check if user has orders
        SELECT COUNT(*) INTO v_order_count FROM orders WHERE user_id = p_user_id;
        IF v_order_count > 0 THEN
            SET p_result_code = 409;
            SET p_result_message = 'Cannot delete user with existing orders';
        ELSE
            -- Delete user (cascades will handle related records)
            DELETE FROM users WHERE id = p_user_id;
            
            SET p_result_code = 200;
            SET p_result_message = 'User deleted successfully';
        END IF;
    END IF;
END//
DELIMITER ;

-- Procedure to get user by ID
DELIMITER //
CREATE PROCEDURE sp_get_user_by_id(
    IN p_user_id BIGINT
)
BEGIN
    SELECT 
        id,
        first_name,
        last_name,
        email,
        phone_number,
        address,
        role,
        created_at
    FROM users 
    WHERE id = p_user_id;
END//
DELIMITER ;

-- Procedure to list users with pagination
DELIMITER //
CREATE PROCEDURE sp_list_users(
    IN p_page_offset INT DEFAULT 0,
    IN p_page_size INT DEFAULT 10,
    IN p_search_term VARCHAR(255) DEFAULT NULL,
    IN p_role_filter VARCHAR(20) DEFAULT NULL
)
BEGIN
    DECLARE v_sql TEXT;
    
    SET v_sql = CONCAT(
        'SELECT id, first_name, last_name, email, phone_number, role, created_at ',
        'FROM users WHERE 1=1 '
    );
    
    -- Add search filter if provided
    IF p_search_term IS NOT NULL AND p_search_term != '' THEN
        SET v_sql = CONCAT(v_sql, 
            'AND (first_name LIKE ''%', p_search_term, '%'' ',
            'OR last_name LIKE ''%', p_search_term, '%'' ',
            'OR email LIKE ''%', p_search_term, '%'') ');
    END IF;
    
    -- Add role filter if provided
    IF p_role_filter IS NOT NULL AND p_role_filter != '' THEN
        SET v_sql = CONCAT(v_sql, 'AND role = ''', p_role_filter, ''' ');
    END IF;
    
    -- Add ordering and pagination
    SET v_sql = CONCAT(v_sql, 
        'ORDER BY created_at DESC ',
        'LIMIT ', p_page_size, ' ',
        'OFFSET ', p_page_offset
    );
    
    -- Execute dynamic SQL
    SET @sql = v_sql;
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
    
    -- Get total count for pagination
    SET v_sql = 'SELECT COUNT(*) as total_count FROM users WHERE 1=1 ';
    
    IF p_search_term IS NOT NULL AND p_search_term != '' THEN
        SET v_sql = CONCAT(v_sql, 
            'AND (first_name LIKE ''%', p_search_term, '%'' ',
            'OR last_name LIKE ''%', p_search_term, '%'' ',
            'OR email LIKE ''%', p_search_term, '%'') ');
    END IF;
    
    IF p_role_filter IS NOT NULL AND p_role_filter != '' THEN
        SET v_sql = CONCAT(v_sql, 'AND role = ''', p_role_filter, ''' ');
    END IF;
    
    SET @sql = v_sql;
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
END//
DELIMITER ;

-- Product Management Procedures

-- Procedure to create a new product
DELIMITER //
CREATE PROCEDURE sp_create_product(
    IN p_name VARCHAR(100),
    IN p_description VARCHAR(500),
    IN p_price DECIMAL(10,2),
    IN p_image_url VARCHAR(500),
    IN p_stock_quantity INT,
    IN p_is_available BOOLEAN,
    IN p_category_id BIGINT,
    OUT p_product_id BIGINT,
    OUT p_result_code INT,
    OUT p_result_message VARCHAR(255)
)
BEGIN
    DECLARE v_category_count INT;
    
    -- Validate inputs
    IF p_name IS NULL OR p_name = '' THEN
        SET p_result_code = 400;
        SET p_result_message = 'Product name is required';
    ELSEIF p_price IS NULL OR p_price <= 0 THEN
        SET p_result_code = 400;
        SET p_result_message = 'Valid price is required';
    ELSEIF p_stock_quantity IS NULL OR p_stock_quantity < 0 THEN
        SET p_result_code = 400;
        SET p_result_message = 'Valid stock quantity is required';
    ELSE
        -- Check if category exists
        SELECT COUNT(*) INTO v_category_count FROM categories WHERE id = p_category_id;
        IF v_category_count = 0 THEN
            SET p_result_code = 404;
            SET p_result_message = 'Category not found';
        ELSE
            -- Insert new product
            INSERT INTO products (name, description, price, image_url, stock_quantity, is_available, category_id)
            VALUES (p_name, p_description, p_price, p_image_url, p_stock_quantity, COALESCE(p_is_available, TRUE), p_category_id);
            
            SET p_product_id = LAST_INSERT_ID();
            SET p_result_code = 201;
            SET p_result_message = 'Product created successfully';
        END IF;
    END IF;
END//
DELIMITER ;

-- Procedure to update product
DELIMITER //
CREATE PROCEDURE sp_update_product(
    IN p_product_id BIGINT,
    IN p_name VARCHAR(100),
    IN p_description VARCHAR(500),
    IN p_price DECIMAL(10,2),
    IN p_image_url VARCHAR(500),
    IN p_stock_quantity INT,
    IN p_is_available BOOLEAN,
    IN p_category_id BIGINT,
    OUT p_result_code INT,
    OUT p_result_message VARCHAR(255)
)
BEGIN
    DECLARE v_product_count INT;
    DECLARE v_category_count INT;
    
    -- Check if product exists
    SELECT COUNT(*) INTO v_product_count FROM products WHERE id = p_product_id;
    IF v_product_count = 0 THEN
        SET p_result_code = 404;
        SET p_result_message = 'Product not found';
    ELSE
        -- Check if category exists
        SELECT COUNT(*) INTO v_category_count FROM categories WHERE id = p_category_id;
        IF v_category_count = 0 THEN
            SET p_result_code = 404;
            SET p_result_message = 'Category not found';
        ELSE
            -- Update product
            UPDATE products 
            SET name = p_name,
                description = p_description,
                price = p_price,
                image_url = p_image_url,
                stock_quantity = p_stock_quantity,
                is_available = p_is_available,
                category_id = p_category_id
            WHERE id = p_product_id;
            
            SET p_result_code = 200;
            SET p_result_message = 'Product updated successfully';
        END IF;
    END IF;
END//
DELIMITER ;

-- Procedure to get product details
DELIMITER //
CREATE PROCEDURE sp_get_product_details(
    IN p_product_id BIGINT
)
BEGIN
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
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.id = p_product_id;
END//
DELIMITER ;

-- Order Management Procedures

-- Procedure to create an order
DELIMITER //
CREATE PROCEDURE sp_create_order(
    IN p_user_id BIGINT,
    IN p_delivery_address TEXT,
    IN p_payment_method VARCHAR(50),
    IN p_cart_items JSON, -- JSON array of product_id and quantity
    OUT p_order_id BIGINT,
    OUT p_order_number VARCHAR(50),
    OUT p_result_code INT,
    OUT p_result_message VARCHAR(255)
)
BEGIN
    DECLARE v_user_count INT;
    DECLARE v_total_amount DECIMAL(10,2) DEFAULT 0;
    DECLARE v_product_id BIGINT;
    DECLARE v_quantity INT;
    DECLARE v_price DECIMAL(10,2);
    DECLARE v_stock INT;
    DECLARE v_item_count INT DEFAULT 0;
    DECLARE i INT DEFAULT 0;
    DECLARE v_json_length INT;
    
    -- Check if user exists
    SELECT COUNT(*) INTO v_user_count FROM users WHERE id = p_user_id;
    IF v_user_count = 0 THEN
        SET p_result_code = 404;
        SET p_result_message = 'User not found';
    ELSE
        -- Generate unique order number
        SET p_order_number = CONCAT('ORD', DATE_FORMAT(NOW(), '%Y%m%d'), LPAD(FLOOR(RAND() * 10000), 4, '0'));
        
        -- Calculate total amount and validate stock
        SET v_json_length = JSON_LENGTH(p_cart_items);
        WHILE i < v_json_length DO
            SET v_product_id = JSON_UNQUOTE(JSON_EXTRACT(p_cart_items, CONCAT('$[', i, '].product_id')));
            SET v_quantity = JSON_UNQUOTE(JSON_EXTRACT(p_cart_items, CONCAT('$[', i, '].quantity')));
            
            -- Get product price and stock
            SELECT price, stock_quantity INTO v_price, v_stock 
            FROM products WHERE id = v_product_id AND is_available = TRUE;
            
            IF v_price IS NULL THEN
                SET p_result_code = 404;
                SET p_result_message = CONCAT('Product ', v_product_id, ' not found or unavailable');
                LEAVE proc_label;
            END IF;
            
            IF v_stock < v_quantity THEN
                SET p_result_code = 409;
                SET p_result_message = CONCAT('Insufficient stock for product ', v_product_id);
                LEAVE proc_label;
            END IF;
            
            SET v_total_amount = v_total_amount + (v_price * v_quantity);
            SET i = i + 1;
        END WHILE;
        
        -- Create order
        INSERT INTO orders (user_id, order_number, total_amount, delivery_address, payment_method)
        VALUES (p_user_id, p_order_number, v_total_amount, p_delivery_address, p_payment_method);
        
        SET p_order_id = LAST_INSERT_ID();
        
        -- Create order items and update stock
        SET i = 0;
        WHILE i < v_json_length DO
            SET v_product_id = JSON_UNQUOTE(JSON_EXTRACT(p_cart_items, CONCAT('$[', i, '].product_id')));
            SET v_quantity = JSON_UNQUOTE(JSON_EXTRACT(p_cart_items, CONCAT('$[', i, '].quantity')));
            
            -- Get product details for order item
            SELECT name, price INTO @product_name, @product_price 
            FROM products WHERE id = v_product_id;
            
            -- Insert order item
            INSERT INTO order_items (order_id, product_id, product_name, quantity, price, total_price, product_image)
            VALUES (p_order_id, v_product_id, @product_name, v_quantity, @product_price, (@product_price * v_quantity), 
                    (SELECT image_url FROM products WHERE id = v_product_id));
            
            -- Update product stock
            UPDATE products SET stock_quantity = stock_quantity - v_quantity WHERE id = v_product_id;
            
            SET i = i + 1;
        END WHILE;
        
        SET p_result_code = 201;
        SET p_result_message = 'Order created successfully';
    END IF;
    
    proc_label: BEGIN END;
END//
DELIMITER ;

-- Procedure to get order summary
DELIMITER //
CREATE PROCEDURE sp_get_order_summary(
    IN p_order_id BIGINT
)
BEGIN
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
    WHERE o.id = p_order_id
    GROUP BY o.id, o.order_number, o.total_amount, o.status, o.delivery_address, 
             o.payment_method, o.order_date, o.delivery_date, u.first_name, u.last_name, u.email, u.phone_number;
END//
DELIMITER ;

-- Utility Procedures

-- Procedure to log login attempts
DELIMITER //
CREATE PROCEDURE sp_log_login_attempt(
    IN p_user_id BIGINT,
    IN p_email VARCHAR(100),
    IN p_ip_address VARCHAR(45),
    IN p_user_agent TEXT,
    IN p_login_status ENUM('SUCCESS', 'FAILURE'),
    IN p_failure_reason VARCHAR(200)
)
BEGIN
    INSERT INTO login_audit (user_id, email, ip_address, user_agent, login_status, failure_reason)
    VALUES (p_user_id, p_email, p_ip_address, p_user_agent, p_login_status, p_failure_reason);
END//
DELIMITER ;

-- Procedure to get database statistics
DELIMITER //
CREATE PROCEDURE sp_get_database_statistics()
BEGIN
    -- User statistics
    SELECT 
        'users' as table_name,
        COUNT(*) as total_count,
        COUNT(CASE WHEN role = 'ADMIN' THEN 1 END) as admin_count,
        COUNT(CASE WHEN role = 'USER' THEN 1 END) as user_count,
        DATE(created_at) as created_date
    FROM users
    UNION ALL
    -- Product statistics
    SELECT 
        'products' as table_name,
        COUNT(*) as total_count,
        COUNT(CASE WHEN is_available = TRUE THEN 1 END) as available_count,
        COUNT(CASE WHEN is_available = FALSE THEN 1 END) as unavailable_count,
        DATE(created_at) as created_date
    FROM products
    UNION ALL
    -- Order statistics
    SELECT 
        'orders' as table_name,
        COUNT(*) as total_count,
        COUNT(CASE WHEN status = 'DELIVERED' THEN 1 END) as delivered_count,
        COUNT(CASE WHEN status = 'PENDING' THEN 1 END) as pending_count,
        DATE(order_date) as created_date
    FROM orders;
END//
DELIMITER ;

-- Show created procedures
SHOW PROCEDURE STATUS WHERE db = 'grocery_db';

-- Test some procedures
CALL sp_get_database_statistics();
