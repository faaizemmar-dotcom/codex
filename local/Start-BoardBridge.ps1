$ErrorActionPreference = 'Stop'
$faaiRoot = 'D:\FA-ai-Labs\operations'
$faaiLock = Join-Path $faaiRoot 'board-bridge.lock'
if (Test-Path -LiteralPath $faaiLock) {
    $record = Get-Content -LiteralPath $faaiLock -Raw | ConvertFrom-Json
    if (Get-Process -Id $record.pid -ErrorAction SilentlyContinue) { return }
    Remove-Item -LiteralPath $faaiLock
}
Start-Process -FilePath 'C:\Program Files\nodejs\node.exe' -ArgumentList @('D:\FA-ai-Labs\control\bridge.cjs', 'serve') -WorkingDirectory 'D:\FA-ai-Labs\control' -WindowStyle Hidden -RedirectStandardOutput (Join-Path $faaiRoot 'board-bridge.stdout.log') -RedirectStandardError (Join-Path $faaiRoot 'board-bridge.stderr.log')
