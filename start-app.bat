@echo off
REM Navigate to the project folder (if BAT is in root, this is optional)
cd /d %~dp0

REM Clear the terminal
cls

REM Start Expo development server in a new terminal window
start cmd /k "npm start -- --tunnel"

REM Wait a few seconds for Expo to start
timeout /t 5 /nobreak >nul

REM Open Bluestacks (replace with your Bluestacks installation path)
REM Default paths: 
REM 64-bit: "C:\Program Files\BlueStacks_nxt\HD-Player.exe"
REM 32-bit: "C:\Program Files (x86)\BlueStacks\HD-Player.exe"

start "" "C:\Program Files\BlueStacks_nxt\HD-Player.exe"

exit
