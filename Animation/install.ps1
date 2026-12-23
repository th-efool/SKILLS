# Installs every skill in this folder for Claude Code, Antigravity and Codex.
#   .\install.ps1              current user
#   .\install.ps1 -AllUsers    every Windows user (run from an Administrator PowerShell)
# Skills that already exist are left alone; add -Force to overwrite them.
param([switch]$AllUsers, [switch]$Force)
$ErrorActionPreference = 'Stop'

if ($AllUsers) {
    $me = [Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()
    if (-not $me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
        throw '-AllUsers needs an Administrator PowerShell.'
    }
    $profiles = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList\*' |
        Where-Object { $_.PSChildName -match '^S-1-(5-21|12-1)-' } |
        ForEach-Object { $_.ProfileImagePath } |
        Where-Object { Test-Path -LiteralPath $_ }
} else {
    $profiles = @($env:USERPROFILE)
}

$skills = Get-ChildItem -LiteralPath $PSScriptRoot -Directory
foreach ($userHome in $profiles) {
    # .claude\skills: Claude Code. .gemini\config\skills: Antigravity. .codex\skills: Codex.
    foreach ($target in '.claude\skills', '.gemini\config\skills', '.codex\skills') {
        $root = Join-Path $userHome $target
        New-Item -ItemType Directory -Force -Path $root | Out-Null
        $added = 0
        foreach ($skill in $skills) {
            $dest = Join-Path $root $skill.Name
            if ((Test-Path -LiteralPath $dest) -and -not $Force) { continue }
            New-Item -ItemType Directory -Force -Path $dest | Out-Null
            Copy-Item -Path (Join-Path $skill.FullName '*') -Destination $dest -Recurse -Force
            $added++
        }
        Write-Host "$root : $added installed, $($skills.Count - $added) already there"
    }
}
