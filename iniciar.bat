@echo off
chcp 65001 >nul
title Far Out
cd /d "%~dp0"
set PUERTO=8123
set ABRIR=start "" /min cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:%PUERTO%/"
echo.
echo   FAR OUT
echo   El juego se abre en el navegador: http://localhost:%PUERTO%
echo   Deja esta ventana abierta mientras juegas. Para cerrar, pulsa Ctrl+C.
echo.
py -3 -c "" >nul 2>nul && goto :py
node -v >nul 2>nul && goto :node
python -c "" >nul 2>nul && goto :python
echo   No hay Python ni Node instalados: se abre el archivo directamente.
echo   Se puede jugar igual, salvo pasar la partida a otro aparato.
start "" "%~dp0index.html"
goto :fin
:py
%ABRIR%
py -3 -m http.server %PUERTO% --bind 127.0.0.1
goto :fin
:node
%ABRIR%
node servidor.mjs %PUERTO%
goto :fin
:python
%ABRIR%
python -m http.server %PUERTO% --bind 127.0.0.1
:fin
pause
