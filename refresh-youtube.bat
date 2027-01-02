@echo off
setlocal
cd /d "%~dp0"
python generate_youtube_manifest.py
if errorlevel 1 (
  echo.
  echo YouTube лентата не беше обновена. Проверете интернет връзката и опитайте отново.
  pause
  exit /b 1
)
start "" "index.html"
