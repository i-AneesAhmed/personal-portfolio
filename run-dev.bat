@echo off
if not exist "temp" mkdir temp
set TMP=%~dp0temp
set TEMP=%~dp0temp
echo Starting Next.js...
node "%~dp0node_modules\next\dist\bin\next" dev > server.log 2>&1
