# Opens the official season from the newest copy: the sibling Colors-head folder when there is one, otherwise this folder.
param([switch]$NoBrowser)
$projectRoot = Split-Path -Parent $PSScriptRoot
$latestRoot = Join-Path (Split-Path -Parent $projectRoot) 'Colors-head'
if (!(Test-Path -LiteralPath (Join-Path $latestRoot 'tools\launch-game.ps1'))) { $latestRoot = $projectRoot }
if ($latestRoot -ne $projectRoot) {
  # Browser saves belong to the port, so this folder's own server has to give its port to the newest copy.
  $oldServer = Join-Path $projectRoot 'tools\serve-game.mjs'
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
    Where-Object { $_.CommandLine -and $_.CommandLine.Contains('"' + $oldServer + '"') } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -ErrorAction SilentlyContinue; Wait-Process -Id $_.ProcessId -Timeout 5 -ErrorAction SilentlyContinue }
}
& (Join-Path $latestRoot 'tools\launch-game.ps1') -Official -NoBrowser:$NoBrowser
exit $LASTEXITCODE
