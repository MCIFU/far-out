@echo off
chcp 65001 >nul
title Far Out
cd /d "%~dp0"
set PUERTO=8123
echo.
echo   FAR OUT
echo   El juego se abre en el navegador: http://localhost:%PUERTO%
echo   Deja esta ventana abierta mientras juegas. Para cerrar, pulsa Ctrl+C.
echo.
where py >nul 2>nul && (start "" http://localhost:%PUERTO%/ & py -3 -m http.server %PUERTO% --bind 127.0.0.1 & goto :fin)
where python >nul 2>nul && (start "" http://localhost:%PUERTO%/ & python -m http.server %PUERTO% --bind 127.0.0.1 & goto :fin)
where node >nul 2>nul && (start "" http://localhost:%PUERTO%/ & node servidor.mjs %PUERTO% & goto :fin)
echo   No hay Python ni Node instalados: se abre el archivo directamente.
echo   Se puede jugar igual, salvo pasar la partida a otro aparato.
start "" "%~dp0index.html"
:fin
pause
