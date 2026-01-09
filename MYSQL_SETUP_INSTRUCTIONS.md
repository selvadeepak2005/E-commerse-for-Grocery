# MySQL Workbench Setup for GroceryHub

## 🗄️ **Database Configuration**

### **Connection Details:**
- **Database Name**: `grocery_db`
- **Host**: `localhost`
- **Port**: `3306`
- **Username**: `root`
- **Password**: `Selva@2005`

---

## 📋 **Setup Steps:**

### **1. Open MySQL Workbench**
- Launch MySQL Workbench
- Click on the "+" to add a new connection

### **2. Create Connection**
- **Connection Name**: GroceryHub
- **Hostname**: localhost
- **Port**: 3306
- **Username**: root
- **Password**: Click "Store in Keychain" and enter `Selva@2005`

### **3. Test Connection**
- Click "Test Connection"
- Should show "Successfully made the MySQL connection"

### **4. Create Database**
- Connect to MySQL
- Run this SQL query:
```sql
CREATE DATABASE IF NOT EXISTS grocery_db;
USE grocery_db;
```

### **5. Run Schema Script**
- Open the file: `c:/Users/Selva Deepak/Desktop/prakash/create_database.sql`
- Execute the script to create all tables

### **6. Verify Tables**
- Run this query to verify tables were created:
```sql
SHOW TABLES;
```

You should see:
- users
- categories
- products
- orders
- carts

---

## 🚀 **After MySQL Setup:**

1. **Start Frontend**: Already running on http://localhost:3000
2. **Start Backend**: Double-click `START_FULL_PROJECT.bat`
3. **Test API**: http://localhost:8082/api/products

---

## 🔧 **Troubleshooting:**

### **Connection Issues:**
- Make sure MySQL service is running
- Check if port 3306 is available
- Verify password: `Selva@2005`

### **Permission Issues:**
- Run MySQL Workbench as Administrator
- Check if user has CREATE DATABASE privileges

---

## ✅ **Verification:**

Once setup is complete, you should be able to:
1. Access: http://localhost:3000 (Frontend)
2. Access: http://localhost:8082/api/products (Backend API)
3. Login to admin panel: http://localhost:3000/admin.html

---

*Setup Instructions for GroceryHub Project*
