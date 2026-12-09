$ErrorActionPreference = 'Stop'
$appUrl = 'http://localhost:8765'
try { $response = Invoke-WebRequest -Uri $appUrl -UseBasicParsing -TimeoutSec 2 } catch { $response = $null }
if (-not $response) {
    Start-Process -FilePath (Get-Command node).Source -ArgumentList ('"' + (Join-Path $PSScriptRoot 'servidor.cjs') + '"') -WorkingDirectory $PSScriptRoot -WindowStyle Hidden
    Start-Sleep -Seconds 2
}
Start-Process $appUrl
