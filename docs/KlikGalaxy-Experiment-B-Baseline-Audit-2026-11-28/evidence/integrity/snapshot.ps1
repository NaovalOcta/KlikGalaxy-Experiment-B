param([string]$Repo, [string]$Output)
$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath $Repo
try {
  $tracked = @(git ls-files)
  $untracked = @(git ls-files --others --exclude-standard)
  $oldEvidence = @(Get-ChildItem -LiteralPath test-results -Recurse -Force -File | ForEach-Object { $_.FullName.Substring($Repo.Length + 1).Replace('\','/') })
  $distFiles = @(Get-ChildItem -LiteralPath dist -Recurse -Force -File | ForEach-Object { $_.FullName.Substring($Repo.Length + 1).Replace('\','/') })
  $files = @($tracked + $untracked + $oldEvidence + $distFiles) | Sort-Object -Unique | ForEach-Object {
    if (Test-Path -LiteralPath $_ -PathType Leaf) {
      $digest = Get-FileHash -Algorithm SHA256 -LiteralPath $_
      [ordered]@{ path = $_; sha256 = $digest.Hash.ToLowerInvariant(); bytes = (Get-Item -LiteralPath $_).Length }
    } else { [ordered]@{ path = $_; missing = $true } }
  }
  $state = [ordered]@{
    at = (Get-Date).ToString('o')
    root = (git rev-parse --show-toplevel)
    head = (git rev-parse HEAD)
    branch = (git branch --show-current)
    status = @(git --no-optional-locks status --short --branch --untracked-files=all)
    index = @(git ls-files --stage)
    unstaged = @(git -c core.safecrlf=false diff --name-status)
    staged = @(git diff --cached --name-status)
    refs = @(git for-each-ref --format='%(refname) %(objectname)')
    trackedCount = $tracked.Count
    historicalEvidenceCount = $oldEvidence.Count
    files = @($files)
  }
  $state | ConvertTo-Json -Depth 7 | Set-Content -Encoding utf8 -LiteralPath $Output
} finally { Pop-Location }

