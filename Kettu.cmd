@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $m=@{}; foreach($d in 'music','radio'){$m[$d]=@(Get-ChildItem -LiteralPath $d -File -Filter '*.mp3' | ForEach-Object {$_.Name})}; Set-Content -LiteralPath 'local.js' -Encoding UTF8 -Value ('window.LOCAL33='+($m | ConvertTo-Json -Compress)+';')"
if errorlevel 1 (pause & exit /b 1)
start "" "index.html"
