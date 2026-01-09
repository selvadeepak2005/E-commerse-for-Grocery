@echo off
echo ========================================
echo Starting GroceryHub Full Project
echo ========================================
echo.

echo [1/2] Starting Backend Server...
cd /d "c:\Users\Selva Deepak\Desktop\prakash"
echo Backend: Starting Spring Boot application...
start "Backend Server" cmd /k "mvn spring-boot:run"

echo.
echo [2/2] Starting Frontend Server...
cd /d "c:\Users\Selva Deepak\Desktop\prakash\frontend"
echo Frontend: Starting Node.js server...
start "Frontend Server" cmd /k "node start.js"

echo.
echo ========================================
echo GroceryHub Servers Starting...
echo ========================================
echo.
echo Backend: http://localhost:8082
echo Frontend: http://localhost:3000
echo.
echo Please wait 30 seconds for servers to start
echo.
echo Access URLs:
echo   Homepage: http://localhost:3000/
echo   Login: http://localhost:3000/login.html?test=1
echo   Signup: http://localhost:3000/signup.html?test=1
echo   Admin: http://localhost:3000/admin.html
echo.
echo Press any key to exit this window...
pause
