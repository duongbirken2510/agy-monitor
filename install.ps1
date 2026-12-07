$ErrorActionPreference = "Stop"

$SourceDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PluginDest = Join-Path $HOME ".gemini\config\plugins\agy-monitor"

Write-Host "[Agy Monitor] Installing to $PluginDest ..." -ForegroundColor Cyan

# Resolve Node.js executable path (avoids GUI PATH issues on Windows)
$NodeBin = "node"
$NodeCmd = Get-Command node -ErrorAction SilentlyContinue
if ($NodeCmd -and $NodeCmd.Source) {
    $NodeBin = $NodeCmd.Source
} elseif (Test-Path "$env:ProgramFiles\nodejs\node.exe") {
    $NodeBin = "$env:ProgramFiles\nodejs\node.exe"
}

New-Item -ItemType Directory -Force -Path $PluginDest | Out-Null

foreach ($item in @("plugin.json", "README.md", "assets", "bin", "dist", "skills", "src")) {
    $srcPath = Join-Path $SourceDir $item
    if (Test-Path $srcPath) {
        $dstPath = Join-Path $PluginDest $item
        if (Test-Path $dstPath) { Remove-Item -Recurse -Force $dstPath }
        Copy-Item -Recurse -Force $srcPath $dstPath
    }
}

$McpConfig = @{
    mcpServers = @{
        monitor = @{
            command = $NodeBin
            args    = @(
                '${PLUGIN_ROOT}/bin/server.cjs',
                '--data_dir=${PLUGIN_DATA}'
            )
        }
    }
} | ConvertTo-Json -Depth 5

Set-Content -Path (Join-Path $PluginDest "mcp_config.json") -Value $McpConfig -Encoding UTF8

Write-Host "[Agy Monitor] Installed v1.2.0 successfully! Node runtime: $NodeBin" -ForegroundColor Green
Write-Host "[Agy Monitor] Open 'Agy Monitor' from the Left Sidebar or run /agy-monitor in a new chat." -ForegroundColor Green
