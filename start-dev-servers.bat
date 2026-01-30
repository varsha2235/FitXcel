@echo off
REM FitXcel Development Server Launcher - Windows Batch

setlocal enabledelayedexpansion

echo.
echo ================================================
echo  FitXcel Development Server Launcher
echo ================================================
echo.

REM Kill any existing node processes
echo Stopping any existing Node.js processes...
taskkill /IM node.exe /F 2>nul
timeout /t 2 /nobreak >nul

REM Start backend server
echo.
echo Starting backend server on port 5000...
start "FitXcel Backend" cmd /k "cd server && npm start"
timeout /t 3 /nobreak >nul

REM Start frontend server
echo Starting frontend server on port 3000...
start "FitXcel Frontend" cmd /k "cd client && npm start"
timeout /t 5 /nobreak >nul

echo.
echo ================================================
echo  Development servers starting...
echo ================================================
echo.
echo Backend URL:  http://localhost:5000
echo Frontend URL: http://localhost:3000
echo.
echo Admin Login:
echo   Email: admin123@gmail.com
echo   Password: admin@123
echo.
echo Close both console windows to stop the servers
echo.

pause
