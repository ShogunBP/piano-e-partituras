# 🚀 Comandos para Criar Repositório no GitHub

Siga estes passos para criar e enviar seu projeto para o GitHub.

## 📋 Passo a Passo

### 1. Criar o Repositório no GitHub

1. Acesse: https://github.com/new
2. Preencha:
   - **Repository name**: `piano-e-partituras`
   - **Description**: "Landing page moderna para vendas do Kit Partituras + Playbacks"
   - **Visibility**: Escolha Public ou Private
   - ⚠️ **NÃO marque** "Initialize with README" (já temos um)
   - ⚠️ **NÃO marque** "Add .gitignore" (já temos um)
   - ⚠️ **NÃO marque** "Choose a license"
3. Clique em **"Create repository"**

### 2. Executar Comandos no Terminal

Abra o terminal na pasta do projeto e execute:

```powershell
# Opção 1: Usar o script automatizado
.\setup-git.ps1

# Opção 2: Executar comandos manualmente (veja abaixo)
```

### 3. Comandos Manuais (se preferir)

```powershell
# 1. Inicializar Git
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Fazer primeiro commit
git commit -m "Initial commit: Landing page Piano e Partituras"

# 4. Renomear branch para main
git branch -M main

# 5. Adicionar remote do GitHub
git remote add origin https://github.com/ShogunBP/piano-e-partituras.git

# 6. Fazer push para o GitHub
git push -u origin main
```

## ✅ Verificação

Após o push, acesse:
```
https://github.com/ShogunBP/piano-e-partituras
```

Você deve ver todos os arquivos do projeto, incluindo:
- ✅ README.md
- ✅ BLUEPRINT.md
- ✅ package.json
- ✅ src/
- ✅ E todos os outros arquivos

## 🔄 Comandos Úteis para o Futuro

### Fazer alterações e enviar

```powershell
git add .
git commit -m "Descrição das alterações"
git push
```

### Ver status das alterações

```powershell
git status
```

### Atualizar do GitHub

```powershell
git pull
```

## 🐛 Problemas Comuns

### Erro: "authentication failed"

**Solução:**
1. Vá em GitHub → Settings → Developer settings → Personal access tokens
2. Crie um novo token com permissões de `repo`
3. Use o token como senha quando o Git pedir

### Erro: "remote origin already exists"

```powershell
git remote remove origin
git remote add origin https://github.com/ShogunBP/piano-e-partituras.git
```

### Erro: "branch 'main' has no upstream branch"

```powershell
git push -u origin main
```

---

**Dúvidas?** Consulte a [documentação oficial do Git](https://git-scm.com/doc) ou [GitHub Docs](https://docs.github.com).
