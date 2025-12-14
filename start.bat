@echo off
REM Clayr Prototype - Quick Start Script for Cursor (Windows)

echo 🚀 Clayr Prototype - Quick Start
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo    Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js installed
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed!
    pause
    exit /b 1
)

echo ✅ npm installed
npm --version
echo.

REM Install dependencies
echo 📦 Installing dependencies...
echo    This may take 30-60 seconds...
echo.
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Installation failed!
    echo    Try running: npm install --legacy-peer-deps
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed successfully!
echo.

REM Start the dev server
echo 🎯 Starting development server...
echo.
echo    Your app will be available at:
echo    👉 http://localhost:3000
echo.
echo    Press Ctrl+C to stop the server
echo.
echo ================================
echo.

call npm run dev
