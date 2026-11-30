$ErrorActionPreference = "Stop"
$payload = [Console]::In.ReadToEnd() | ConvertFrom-Json
$command = ""
if ($payload.tool_input -and $payload.tool_input.command) { $command = [string]$payload.tool_input.command }
$blocked = @("git push --force", "git reset --hard", "DROP TABLE", "TRUNCATE", "rm -rf", "Remove-Item")
$deny = $false
foreach ($pattern in $blocked) { if ($command -like "*$pattern*") { $deny = $true } }
if ($deny) {
  [Console]::Out.Write('{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"ARENA LEAGUE policy blocks destructive commands."}}')
} else {
  [Console]::Out.Write('{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"allow"}}')
}
