@echo off
echo Starting GroceryHub Frontend Server...
echo.
cd /d "c:\Users\Selva Deepak\Desktop\prakash\frontend"
echo Current directory: %CD%
echo.
echo Checking Node.js...
node --version
echo.
echo Starting server on port 3000...
echo.
node start.js
echo.
echo Server stopped. Press any key to exit...
pause
