@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Сайт: http://localhost:8000
echo Для остановки нажмите Ctrl+C.
start "" http://localhost:8000
where py >nul 2>nul
if not errorlevel 1 (
  py -m http.server 8000
) else (
  python -m http.server 8000
)
pause
