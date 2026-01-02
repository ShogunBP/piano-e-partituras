# Script para inicializar Git e criar repositório no GitHub
# Execute este script na pasta do projeto

Write-Host "🚀 Configurando repositório Git..." -ForegroundColor Cyan

# 1. Inicializar Git
Write-Host "`n1. Inicializando Git..." -ForegroundColor Yellow
git init

# 2. Adicionar todos os arquivos
Write-Host "`n2. Adicionando arquivos..." -ForegroundColor Yellow
git add .

# 3. Fazer primeiro commit
Write-Host "`n3. Criando primeiro commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Landing page Piano e Partituras"

# 4. Renomear branch para main
Write-Host "`n4. Configurando branch main..." -ForegroundColor Yellow
git branch -M main

# 5. Adicionar remote
Write-Host "`n5. Adicionando remote do GitHub..." -ForegroundColor Yellow
Write-Host "   IMPORTANTE: Você precisa criar o repositório no GitHub primeiro!" -ForegroundColor Red
Write-Host "   Acesse: https://github.com/new" -ForegroundColor Green
Write-Host "   Nome do repositório: piano-e-partituras" -ForegroundColor Green
Write-Host "   NÃO marque 'Initialize with README'" -ForegroundColor Yellow
Write-Host ""
$proceed = Read-Host "Já criou o repositório no GitHub? (s/n)"

if ($proceed -eq "s" -or $proceed -eq "S") {
    git remote add origin https://github.com/ShogunBP/piano-e-partituras.git
    
    Write-Host "`n6. Fazendo push para o GitHub..." -ForegroundColor Yellow
    git push -u origin main
    
    Write-Host "`n✅ Repositório criado com sucesso!" -ForegroundColor Green
    Write-Host "   Acesse: https://github.com/ShogunBP/piano-e-partituras" -ForegroundColor Cyan
} else {
    Write-Host "`n⚠️  Execute os comandos manualmente após criar o repositório:" -ForegroundColor Yellow
    Write-Host "   git remote add origin https://github.com/ShogunBP/piano-e-partituras.git" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
}
