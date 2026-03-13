@echo off
setlocal

REM ------------------------------------------------------------------
REM Activity Tracker launcher (Windows)
REM ------------------------------------------------------------------
REM This script assumes:
REM - Your project lives in WSL at: /home/teoyongsong/activity tracker
REM - You have WSL installed and accessible via the 'wsl' command
REM - Maven and Node.js are installed inside WSL
REM ------------------------------------------------------------------

echo Starting Activity Tracker backend in WSL...
start "ActivityTracker-Backend" wsl bash -lc "cd '/home/teoyongsong/activity tracker/backend' && mvn spring-boot:run"

echo Starting Activity Tracker frontend in WSL...
start "ActivityTracker-Frontend" wsl bash -lc "cd '/home/teoyongsong/activity tracker/frontend' && npm install && npm run dev"

echo.
echo Backend and frontend are starting in separate WSL terminals.
echo Open http://localhost:5173 in your browser after they finish starting.

endlocal

