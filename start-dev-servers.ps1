#!/usr/bin/env powershell
# FitXcel Development Server Launcher
# Windows PowerShell script to properly start backend and frontend

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "FitXcel Development Server Launcher" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Kill any existing node processes
Write-Host "Stopping any existing Node.js processes..." -ForegroundColor Yellow
taskkill /IM node.exe /F 2>$null | Out-Null
Start-Sleep -Seconds 2

# Check if MongoDB is running
Write-Host "Checking MongoDB status..." -ForegroundColor Yellow
$mongoStatus = Get-Process mongod -ErrorAction SilentlyContinue
if ($mongoStatus) {
    Write-Host "✅ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠️  MongoDB does not appear to be running" -ForegroundColor Red
    Write-Host "   Make sure MongoDB is started before running the app" -ForegroundColor Red
}

Write-Host ""

# Start backend server in a separate process
Write-Host "Starting backend server on port 5000..." -ForegroundColor Yellow
Start-Process -FilePath "node" -ArgumentList "server.js" -WorkingDirectory "$PSScriptRoot\server" -NoNewWindow
Start-Sleep -Seconds 3

# Verify backend is running
$backendCheck = Test-NetConnection -ComputerName localhost -Port 5000 -WarningAction SilentlyContinue
if ($backendCheck.TcpTestSucceeded) {
    Write-Host "✅ Backend server started successfully" -ForegroundColor Green
    Write-Host "   URL: http://localhost:5000" -ForegroundColor Cyan
    Write-Host "   API: http://localhost:5000/api" -ForegroundColor Cyan
    Write-Host "   Health: http://localhost:5000/api/health" -ForegroundColor Cyan
} else {
    Write-Host "❌ Backend server failed to start" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Start frontend server in a separate process
Write-Host "Starting frontend server on port 3000..." -ForegroundColor Yellow
Start-Process -FilePath "npm" -ArgumentList "start" -WorkingDirectory "$PSScriptRoot\client" -NoNewWindow
Start-Sleep -Seconds 5

# Verify frontend is running
$frontendCheck = Test-NetConnection -ComputerName localhost -Port 3000 -WarningAction SilentlyContinue
if ($frontendCheck.TcpTestSucceeded) {
    Write-Host "✅ Frontend server started successfully" -ForegroundColor Green
    Write-Host "   URL: http://localhost:3000" -ForegroundColor Cyan
} else {
    Write-Host "⚠️  Frontend server may not be ready yet" -ForegroundColor Yellow
    Write-Host "   Check for compilation issues" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "✅ Development servers are running!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend URL: http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend URL: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Admin Login:" -ForegroundColor Yellow
Write-Host "  Email: admin123@gmail.com" -ForegroundColor White
Write-Host "  Password: admin@123" -ForegroundColor White
Write-Host ""
Write-Host "To stop the servers, close both console windows" -ForegroundColor Gray
Write-Host ""
