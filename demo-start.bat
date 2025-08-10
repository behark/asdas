@echo off
echo 🚗 Car Dealership - Quick Demo Deployment
echo =========================================

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed!
    echo 📥 Please install Node.js from: https://nodejs.org/
    echo.
    echo After installing Node.js:
    echo 1. Restart this command prompt
    echo 2. Run this script again
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version

echo.
echo 📦 Installing dependencies...
echo This may take a few minutes...

REM Install root dependencies
npm install >nul 2>&1
if errorlevel 1 (
    echo ❌ Failed to install root dependencies
    pause
    exit /b 1
)

REM Install client dependencies
cd client
npm install >nul 2>&1
if errorlevel 1 (
    echo ❌ Failed to install client dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed!

echo.
echo 🏗️  Building demo version...

REM Build the demo
npm run build >nul 2>&1
if errorlevel 1 (
    echo ❌ Build failed
    pause
    exit /b 1
)

echo ✅ Build complete!

echo.
echo 🚀 Starting demo server...
echo.
echo 📱 Your car dealership website will open at:
echo 🔗 http://localhost:3000
echo.
echo 📋 Demo Features:
echo • ✅ Home page with featured cars
echo • ✅ Car inventory with filters  
echo • ✅ Car detail pages
echo • ✅ Contact forms
echo • ✅ Blog and testimonials
echo • ✅ Admin dashboard demo
echo.
echo 🔑 Admin Demo Access:
echo • URL: http://localhost:3000/admin
echo • Email: admin@autodeal.com
echo • Password: admin123
echo.
echo ⚠️  Note: This is a demo version with sample data
echo 💡 Press Ctrl+C to stop the server
echo.

REM Start the development server
npm run dev
