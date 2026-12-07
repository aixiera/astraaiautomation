# Build, serve, check, screenshot — keeps all temp/cache files inside the project.
# Usage: powershell -File tools/review.ps1 -Tag r3
param([string]$Tag = "r")
$ErrorActionPreference = 'Continue'
$priv = Join-Path $PSScriptRoot '..\.private'
New-Item -ItemType Directory -Force "$priv\tmp" | Out-Null
$env:TEMP = (Resolve-Path "$priv\tmp").Path; $env:TMP = $env:TEMP
npm run build 2>&1 | Select-String -Pattern 'error|warn|built in|index-.*\.(js|css)' | ForEach-Object { $_.Line }
node tools/api-check.mjs 2>&1 | ForEach-Object { "$_" }
if (-not (Test-Path dist/index.html)) { "BUILD FAILED"; exit 1 }
$srv = Start-Process -FilePath "cmd.exe" -ArgumentList "/c npx vite preview --port 4179 --strictPort --host 127.0.0.1" -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 5
node tools/shoot.mjs $Tag 2>&1 | ForEach-Object { "$_" }
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'vite preview --port 4179' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue
