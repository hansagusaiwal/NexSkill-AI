@echo off
setlocal
cd /d "%~dp0"
set "PORT=5050"
set "NEXSKILL_HOST=127.0.0.1"
set "HTTPS_ONLY=0"
set "PYTHONUTF8=1"
if exist ".venv\Scripts\python.exe" goto packages
echo Creating a private Python environment...
py -3.12 -m venv .venv 2>nul
if errorlevel 1 py -3.11 -m venv .venv 2>nul
if errorlevel 1 python -m venv .venv
if errorlevel 1 goto problem
:packages
".venv\Scripts\python.exe" -c "import flask, pypdf, waitress, google.oauth2.id_token, reportlab" 2>nul
if not errorlevel 1 goto start
echo Installing dependencies. Internet required on first run.
".venv\Scripts\python.exe" -m pip install -r ai-engine\requirements.txt
if errorlevel 1 goto problem
:start
echo Keep this window open. Open http://localhost:5050 in your browser.
".venv\Scripts\python.exe" ai-engine\app.py
if not errorlevel 1 exit /b
:problem
echo Check the error above. See README.md for manual setup and port conflicts.
pause
exit /b 1
