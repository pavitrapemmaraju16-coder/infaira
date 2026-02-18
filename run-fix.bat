@echo off
echo ==========================================
echo    InfAIra Permanent Fix ^& Restart
echo ==========================================

echo [1/4] Killing stuck Node processes...
taskkill /f /im node.exe >nul 2>&1

echo [2/4] Cleaning Vite cache...
if exist "node_modules\.vite" (
    rmdir /s /q "node_modules\.vite"
)

echo [3/4] Ensuring dependencies are correct...
npm install

echo [4/4] Starting project on port 5173...
echo.
echo Press Ctrl+C to stop the server when done.
echo.
npm run dev
