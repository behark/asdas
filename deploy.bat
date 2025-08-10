@echo off
REM Car Dealership Website - Windows Deploy Script

echo 🚗 Car Dealership Website - Deployment Script
echo ==============================================

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git is not installed or not in PATH
    echo Please install Git from: https://git-scm.com/
    pause
    exit /b 1
)

REM Check if git is initialized
if not exist ".git" (
    echo 📂 Initializing Git repository...
    git init
)

REM Get GitHub username
set /p GITHUB_USERNAME="Enter your GitHub username: "

if "%GITHUB_USERNAME%"=="" (
    echo ❌ GitHub username is required!
    pause
    exit /b 1
)

echo.
echo 🔧 Setting up Git repository...

REM Add all files
git add .

REM Check if there are changes to commit
git diff --staged --quiet
if errorlevel 1 (
    git commit -m "Initial commit: Car dealership website with admin dashboard"
    echo ✅ Files committed to git
) else (
    echo ℹ️  No changes to commit
)

REM Add remote if it doesn't exist
git remote | findstr origin >nul
if errorlevel 1 (
    git remote add origin https://github.com/%GITHUB_USERNAME%/car-dealership.git
    echo ✅ Added GitHub remote
)

echo.
echo 📤 Pushing to GitHub...
echo If the repository doesn't exist, create it at: https://github.com/new
echo Repository name: car-dealership
echo.

REM Push to GitHub
git push -u origin main
if errorlevel 1 (
    echo ❌ Failed to push to GitHub. Make sure the repository exists.
    echo Create it at: https://github.com/new
    pause
    exit /b 1
)

echo ✅ Successfully pushed to GitHub!
echo.
echo 🚀 Next Steps for Deployment:
echo.
echo 1. 📊 Deploy Backend ^(Railway^):
echo    • Go to https://railway.app/
echo    • Login with GitHub
echo    • Click 'New Project' → 'Deploy from GitHub repo'
echo    • Select: %GITHUB_USERNAME%/car-dealership
echo    • Add PostgreSQL service
echo    • Set environment variables ^(see DEPLOYMENT.md^)
echo.
echo 2. 🌐 Deploy Frontend ^(Vercel^):
echo    • Go to https://vercel.com/
echo    • Login with GitHub
echo    • Click 'New Project'
echo    • Import: %GITHUB_USERNAME%/car-dealership
echo    • Root Directory: 'client'
echo    • Set environment variables ^(see DEPLOYMENT.md^)
echo.
echo 3. 🔧 Configure Environment Variables:
echo    • Backend: DATABASE_URL, JWT_SECRET, CLIENT_URL
echo    • Frontend: NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SITE_URL
echo.
echo 4. 🗄️  Run Database Setup:
echo    • npx prisma migrate deploy
echo    • npx prisma db seed
echo.
echo 📋 For detailed instructions, see: DEPLOYMENT.md
echo.
echo 🎉 Your code is now on GitHub!
echo Repository: https://github.com/%GITHUB_USERNAME%/car-dealership
echo.
pause
