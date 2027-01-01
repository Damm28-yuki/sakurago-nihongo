@echo off
title Deploy SakuraGo ke Vercel Production
echo ============================================
echo   SakuraGo (さくらGO) - Deploy ke Vercel
echo ============================================
echo.
set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"
cd /d "D:\.gemini\antigravity\scratch\sakurago-app"

echo [1/2] Membangun bundel produksi...
call npm.cmd run build
if %errorlevel% neq 0 (
  echo Build gagal! Periksa error di atas.
  pause
  exit /b %errorlevel%
)

echo.
echo [2/2] Mengunggah dan men-deploy ke Vercel Production...
echo (Jika diminta login, ikuti tautan di browser untuk konfirmasi 1 klik)
call npx.cmd vercel --prod --yes
echo.
echo Selesai! URL produksi SakuraGo siap dipasang di Android / iPhone.
pause
