param(
    [switch]$KeepData
)

$ErrorActionPreference = "Stop"
$PluginDest = Join-Path $HOME ".gemini\config\plugins\agy-monitor"
$DataDest   = Join-Path $HOME ".gemini\antigravity\plugin_data\agy-monitor"

if (Test-Path $PluginDest) {
    Remove-Item -Recurse -Force $PluginDest
    Write-Host "[Agy Monitor] Removed plugin directory: $PluginDest" -ForegroundColor Green
} else {
    Write-Host "[Agy Monitor] Plugin directory not found: $PluginDest" -ForegroundColor Yellow
}

if (-not $KeepData -and (Test-Path $DataDest)) {
    Remove-Item -Recurse -Force $DataDest
    Write-Host "[Agy Monitor] Removed plugin data directory: $DataDest" -ForegroundColor Green
} elseif ($KeepData) {
    Write-Host "[Agy Monitor] Kept saved preferences & exports in: $DataDest" -ForegroundColor Cyan
}
