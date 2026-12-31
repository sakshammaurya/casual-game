$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
Push-Location $project
try {
    docker build --file docker/Dockerfile.android --target artifacts --output type=local,dest=out/android --progress=plain .
    if ($LASTEXITCODE -ne 0) { throw "Android Docker build failed with exit code $LASTEXITCODE" }
    Write-Host "APK, unsigned AAB and validation reports: $project/out/android"
} finally { Pop-Location }
