@echo off
echo ========================================
echo GitHub Pages Deployment Script
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
git init

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Creating first commit...
git commit -m "Initial portfolio upload - Perfect Lighthouse scores!"

echo.
echo ========================================
echo NEXT STEPS (Do this manually):
echo ========================================
echo 1. Go to https://github.com/new
echo 2. Create a new repository named "portfolio"
echo 3. Copy the repository URL (looks like: https://github.com/yourusername/portfolio.git)
echo 4. Come back here and paste it when prompted
echo.

set /p repo_url="Paste your GitHub repository URL here: "

echo.
echo Step 4: Adding remote repository...
git remote add origin %repo_url%

echo.
echo Step 5: Pushing to GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo SUCCESS! Your portfolio is on GitHub!
echo ========================================
echo.
echo Now enable GitHub Pages:
echo 1. Go to your repository on GitHub
echo 2. Click Settings
echo 3. Click Pages (left sidebar)
echo 4. Source: Deploy from branch
echo 5. Branch: main, folder: / (root)
echo 6. Click Save
echo 7. Wait 2-3 minutes
echo 8. Your site will be live at: https://yourusername.github.io/portfolio/
echo.
pause
