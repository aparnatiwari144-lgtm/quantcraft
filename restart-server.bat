@echo off
cd /d "%~dp0"
echo Restarting Mentor Connect server on port 3001...
echo.
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3001" ^| findstr "LISTENING"') do (
  echo Stopping old server process %%a
  taskkill /PID %%a /F >nul 2>nul
)
echo.
echo Starting fresh server...
npm.cmd start
pause
