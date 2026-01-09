@echo off
echo ========================================
echo GroceryHub - Full Project Startup
echo ========================================
echo.

echo Step 1: Starting Frontend Server...
cd /d "c:/Users/Selva Deepak/Desktop/prakash/frontend"
start "Frontend Server" cmd /k "node server.js"
echo Frontend Server started on http://localhost:3000
echo.

echo Step 2: Please start MySQL Workbench and connect to your database
echo    - Database: grocery_db
echo    - Host: localhost
echo    - Port: 3306
echo    - User: root
echo    - Password: Selva@2005
echo.
echo Once MySQL is running, press any key to start the Backend Server...
pause

echo.
echo Step 3: Starting Backend Server...
cd /d "c:/Users/Selva Deepak/Desktop/prakash"
start "Backend Server" cmd /k "mvn spring-boot:run"
echo Backend Server starting on http://localhost:8082
echo.

echo ========================================
echo Project Startup Complete!
echo ========================================
echo.
echo Access your GroceryHub:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8082
echo - Admin Panel: http://localhost:3000/admin.html
echo.
echo Login Credentials:
echo - Admin: admin@grocery.com / admin123
echo.
echo Press any key to exit...
pause
