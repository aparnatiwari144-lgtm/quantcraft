@echo off
cd /d "%~dp0"
echo Starting Mentor Connect Web Preview...
echo.
start "" http://localhost:3001/host-meet.html
npm.cmd start
pause
