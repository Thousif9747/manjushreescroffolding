@echo off
cd /d "%~dp0"
if not exist "out\index.html" call npm run build
echo.
echo Website: http://localhost:3000
echo Keep the website server window open while viewing the website.
start "Website server" cmd /k "node serve-local.mjs"
timeout /t 2 >nul
start "" "http://localhost:3000"
