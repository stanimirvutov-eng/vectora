@echo off
setlocal
cd /d "%~dp0"
python generate_software_manifest.py
if errorlevel 1 (
  echo.
  echo Python не беше намерен или скриптът не успя.
  pause
  exit /b 1
)
start "" "software.html"
