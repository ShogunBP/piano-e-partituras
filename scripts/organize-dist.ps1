# Script para reorganizar a pasta dist para deploy no Netlify

$distPath = Join-Path $PSScriptRoot "..\dist"
$ultimachancePath = Join-Path $distPath "ultimachance"

# Remover pasta ultimachance se existir
if (Test-Path $ultimachancePath) {
    Remove-Item -Path $ultimachancePath -Recurse -Force
}

# Remover pasta dist dentro de dist se existir
$distDistPath = Join-Path $distPath "dist"
if (Test-Path $distDistPath) {
    Remove-Item -Path $distDistPath -Recurse -Force
}

# Criar pasta ultimachance
New-Item -ItemType Directory -Path $ultimachancePath -Force | Out-Null

# Mover arquivos para ultimachance
$filesToMove = @("index.html", "favicon.ico", "robots.txt", "placeholder.svg", "vsl-video.mp4")
foreach ($file in $filesToMove) {
    $filePath = Join-Path $distPath $file
    if (Test-Path $filePath) {
        Move-Item -Path $filePath -Destination $ultimachancePath -Force
        Write-Host "Moved: $file"
    }
}

# Mover pasta assets
$assetsPath = Join-Path $distPath "assets"
if (Test-Path $assetsPath) {
    Move-Item -Path $assetsPath -Destination $ultimachancePath -Force
    Write-Host "Moved: assets/"
}

Write-Host "`n✅ Estrutura organizada com sucesso!"
Write-Host "📁 Estrutura final:"
Write-Host "   dist/"
Write-Host "   ├── _redirects"
Write-Host "   └── ultimachance/"
Write-Host "       ├── index.html"
Write-Host "       ├── assets/"
Write-Host "       └── ..."

