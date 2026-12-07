@echo off
REM Launches the ST185 Celica workshop library with the app server so the
REM embedded PDF viewer gets the right MIME types for PDF.js (.mjs).
REM Prefer CelicaManual.exe when it includes the MIME fix; this bat is the
REM fallback when you have Python but not a rebuilt exe.
cd /d "%~dp0.."
where python >nul 2>nul && (
  start "" http://127.0.0.1:8765/index.html
  python "celica-manual\build\app.py" --server-only --port 8765
  goto :eof
)
where py >nul 2>nul && (
  start "" http://127.0.0.1:8765/index.html
  py "celica-manual\build\app.py" --server-only --port 8765
  goto :eof
)
echo Python was not found. Install Python 3.12+ or use CelicaManual.exe.
pause
