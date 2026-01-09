# 🧪 Quick Test Guide - Admin & Category Pages

## ✅ **Test Both Pages Now:**

---

## 📂 **Category Page Test:**

### **Direct Access Test:**
1. **URL**: http://localhost:3000/category.html
2. **Expected**: Should show "Fresh Fruits" category by default
3. **Products**: Should load products from database

### **Parameter Test:**
1. **URL**: http://localhost:3000/category.html?id=1&name=Fresh%20Fruits
2. **Expected**: Should show "Fresh Fruits" category
3. **URL**: http://localhost:3000/category.html?id=2&name=Vegetables
4. **Expected**: Should show "Vegetables" category

---

## 👨‍💻 **Admin Panel Test:**

### **Login Test:**
1. **URL**: http://localhost:3000/admin.html
2. **Login**: admin@grocery.com / admin123
3. **Expected**: Should show admin dashboard

### **Product Management Test:**
1. **Click**: "Products" in sidebar
2. **Click**: "Add Product" button
3. **Fill**: Product details
4. **Save**: Should add product to database

---

## 🔍 **What to Check:**

### **Category Page:**
- ✅ Page loads without redirecting
- ✅ Products display correctly
- ✅ Add to cart buttons work
- ✅ Category filters work

### **Admin Panel:**
- ✅ Login modal appears
- ✅ Authentication works
- ✅ Dashboard shows statistics
- ✅ Product management functions

---

## 🎯 **Expected Results:**

### **Category Page Should:**
- Load "Fresh Fruits" by default
- Show products from database
- Allow adding items to cart
- Work with and without URL parameters

### **Admin Panel Should:**
- Show login modal initially
- Allow admin login
- Display dashboard with stats
- Enable product management

---

## 🚀 **Test Steps:**

1. **Test Category**: http://localhost:3000/category.html
2. **Test Admin**: http://localhost:3000/admin.html
3. **Add Product**: Use admin panel to add new item
4. **Verify**: Check if new product appears in category page

---

## ✅ **Both Pages Should Be Working Now!**

**If any issues occur, check browser console (F12) for JavaScript errors.**
