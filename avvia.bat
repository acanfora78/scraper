@echo off
setlocal
title Outreach Scafati
cd /d "%~dp0"

echo ============================================
echo   Outreach Scafati - avvio in corso...
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js non e' installato.
  echo     Scaricalo da https://nodejs.org  ^(versione LTS^) e riavvia questo file.
  echo.
  pause
  exit /b 1
)

if not exist node_modules (
  echo [1/2] Installazione dipendenze ^(solo la prima volta, puo' richiedere qualche minuto^)...
  call npm install
  if errorlevel 1 (
    echo [X] Errore durante l'installazione. Controlla il messaggio qui sopra.
    pause
    exit /b 1
  )
)

if not exist "data\outreach.db" (
  echo [2/2] Caricamento contatti di esempio...
  call npm run seed
)

echo.
echo ============================================
echo   App pronta! Apro il browser su:
echo   http://localhost:3000
echo.
echo   Per chiudere l'app: chiudi questa finestra.
echo ============================================
echo.

start "" http://localhost:3000
call npm run dev

pause
