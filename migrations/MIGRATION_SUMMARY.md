# Grocery Database Migration Summary

## Overview
This document summarizes all database migrations for the Grocery Website project.

## Migration Files

### V1.0.0 - Base Schema
**File**: `schema.sql` (root directory)
- Created complete database schema
- Tables: categories, users, products, carts, cart_items, orders, order_items
- Views: product_details, order_summary, cart_summary
- Includes indexes and foreign key constraints

### V1.0.2 - Add Audit Tables
**File**: `V1.0.2__Add_audit_tables.sql`
- Added audit tables for tracking changes:
  - `user_audit` - Track user record changes
  - `product_audit` - Track product record changes  
  - `order_audit` - Track order status changes
  - `login_audit` - Track login attempts
- Created triggers for automatic audit logging
- Supports JSON storage of old/new values

### V1.0.3 - Add Stored Procedures
**File**: `V1.0.3__Add_stored_procedures.sql`
- Added comprehensive stored procedures:

#### User Management Procedures
- `sp_create_user` - Create new user with validation
- `sp_update_user` - Update user information
- `sp_delete_user` - Delete user (with safety checks)
- `sp_get_user_by_id` - Get user by ID
- `sp_list_users` - List users with pagination and filtering

#### Product Management Procedures
- `sp_create_product` - Create new product
- `sp_update_product` - Update product information
- `sp_get_product_details` - Get product with category details

#### Order Management Procedures
- `sp_create_order` - Create order from cart items
- `sp_get_order_summary` - Get order with user details

#### Utility Procedures
- `sp_log_login_attempt` - Log authentication attempts
- `sp_get_database_statistics` - Get database statistics

## Database Structure

### Core Tables
1. **categories** - Product categories
2. **users** - User accounts
3. **products** - Product inventory
4. **carts** - Shopping carts
5. **cart_items** - Items in carts
6. **orders** - Customer orders
7. **order_items** - Items in orders

### Audit Tables
1. **user_audit** - User change tracking
2. **product_audit** - Product change tracking
3. **order_audit** - Order change tracking
4. **login_audit** - Authentication tracking

### Views
1. **product_details** - Products with category info
2. **order_summary** - Orders with user details
3. **cart_summary** - Carts with totals

## How to Apply Migrations

### Step 1: Apply Base Schema
```sql
-- In MySQL Workbench
File > Run SQL Script... > schema.sql
```

### Step 2: Apply Audit Tables
```sql
-- Run V1.0.2__Add_audit_tables.sql
```

### Step 3: Apply Stored Procedures
```sql
-- Run V1.0.3__Add_stored_procedures.sql
```

## Stored Procedure Usage Examples

### Create User
```sql
CALL sp_create_user(
    'John', 'Doe', 'john@example.com', '1234567890', 
    'hashed_password', '123 Main St', 'USER',
    @user_id, @result_code, @result_message
);
SELECT @user_id, @result_code, @result_message;
```

### Create Product
```sql
CALL sp_create_product(
    'Apple', 'Fresh red apples', 2.99, 'apple.jpg', 
    100, TRUE, 1, @product_id, @result_code, @result_message
);
SELECT @product_id, @result_code, @result_message;
```

### List Users
```sql
CALL sp_list_users(0, 10, NULL, NULL);
```

## Security Features

### Audit Trail
- All changes to key tables are automatically logged
- JSON storage of old/new values
- Timestamp and user tracking
- Login attempt monitoring

### Input Validation
- Stored procedures include comprehensive validation
- Duplicate checking for emails and phone numbers
- Stock validation for orders
- Permission checks

### Data Integrity
- Foreign key constraints enforced
- Check constraints on numeric fields
- Cascade delete rules defined

## Performance Considerations

### Indexes
- Primary keys on all tables
- Foreign key indexes
- Search indexes on frequently queried fields
- Composite indexes for common query patterns

### Views
- Pre-computed joins for common queries
- Reduced query complexity
- Improved performance for reporting

## Testing

### Sample Data
- Sample data can be inserted using the procedures
- Test with various scenarios (success/failure cases)
- Verify audit trail functionality

### Procedure Testing
```sql
-- Test database statistics
CALL sp_get_database_statistics();

-- Test login logging
CALL sp_log_login_attempt(1, 'user@example.com', '127.0.0.1', 'Mozilla/5.0', 'SUCCESS', NULL);
```

## Future Enhancements

### Potential Migrations
- V1.0.4 - Add product reviews/ratings
- V1.0.5 - Add wishlists functionality
- V1.0.6 - Add inventory management features
- V1.0.7 - Add reporting tables

### Performance Optimizations
- Partitioning for large tables
- Additional indexes based on query patterns
- Materialized views for complex reports

## Backup and Recovery

### Backup Strategy
- Regular full backups
- Transaction log backups
- Point-in-time recovery capability

### Migration Rollback
- Each migration file includes rollback procedures
- Test rollback procedures in development
- Document rollback procedures

## Contact Information

For questions about these migrations, contact the database administrator or development team.

---
**Last Updated**: December 2025
**Version**: 1.0.3
**Database**: grocery_db
