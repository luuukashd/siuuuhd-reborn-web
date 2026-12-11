@echo off
title SiuuuHD Webseite - lokaler Test
cd /d "%~dp0"
where php >nul 2>nul
if errorlevel 1 (
  echo PHP ist nicht installiert. Installiere PHP jetzt mit winget ...
  winget install --id PHP.PHP.8.3 -e --accept-source-agreements --accept-package-agreements
  echo.
  echo Fertig. Bitte dieses Fenster schliessen und start-lokal.bat noch einmal starten.
  pause
  exit /b
)
echo Webseite laeuft auf http://localhost:8080
echo Admin-Panel:     http://localhost:8080/admin.html
echo Zum Beenden dieses Fenster schliessen.
start "" http://localhost:8080
php -d upload_max_filesize=200M -d post_max_size=210M -S localhost:8080
