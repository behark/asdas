@echo off
echo 🚀 Car Dealership - GitHub Upload Guide
echo ======================================

echo Checking if Git is installed...
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git is not installed!
    echo.
    echo 📥 Please install Git first:
    echo 1. Go to: https://git-scm.com/download/windows
    echo 2. Download and install Git for Windows
    echo 3. Restart this command prompt
    echo 4. Run this script again
    echo.
    echo 💡 Alternative: Upload manually via GitHub website
    echo    Go to: https://github.com/behark/asdas
    echo    Click "uploading an existing file"
    echo    Drag all files from this folder
    echo.
    pause
    exit /b 1
)

echo ✅ Git is installed!
echo.

echo 🔧 Setting up repository...

REM Initialize git if not already done
if not exist ".git" (
    git init
    echo ✅ Git repository initialized
)

REM Add remote if it doesn't exist
git remote | findstr origin >nul
if errorlevel 1 (
    git remote add origin https://github.com/behark/asdas.git
    echo ✅ Added GitHub remote
) else (
    echo ℹ️  Remote already exists
)

echo.
echo 📦 Adding files to git...
git add .

echo.
echo 💾 Committing changes...
git commit -m "Complete car dealership website with admin dashboard and static demo"

echo.
echo 📤 Pushing to GitHub...
echo Repository: https://github.com/behark/asdas
echo.

git push -u origin main
if errorlevel 1 (
    echo.
    echo ❌ Push failed! This might happen if:
    echo 1. The repository doesn't exist or is private
    echo 2. You don't have write access
    echo 3. Authentication is required
    echo.
    echo 💡 Alternative methods:
    echo 1. Create the repository first at: https://github.com/new
    echo 2. Or upload files manually via GitHub website
    echo.
) else (
    echo.
    echo ✅ Successfully pushed to GitHub!
    echo 🔗 Your repository: https://github.com/behark/asdas
    echo.
    echo 🚀 Next steps:
    echo 1. Visit your repository on GitHub
    echo 2. Deploy frontend to Vercel
    echo 3. Deploy backend to Railway
    echo 4. Or use the static demo in static-demo/ folder
    echo.
)

pause
