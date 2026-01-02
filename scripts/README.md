# Script de Otimização de Imagens

Este script otimiza automaticamente todas as imagens do projeto, reduzindo drasticamente o tamanho dos arquivos e melhorando o desempenho do site.

## 🚀 Como usar

1. **Instalar dependências** (já feito):
   ```bash
   npm install
   ```

2. **Executar o script**:
   ```bash
   npm run optimize-images
   ```

3. **Revisar as imagens otimizadas**:
   - As imagens otimizadas serão criadas em `src/assets-optimized/`
   - Revise as imagens para garantir que a qualidade está boa

4. **Substituir as imagens originais**:
   - Se estiver satisfeito, você pode substituir manualmente as imagens em `src/assets/`
   - Ou atualizar os imports no código para usar `assets-optimized/`

## 📊 O que o script faz

- ✅ Redimensiona imagens para o tamanho exibido (2x para telas retina)
- ✅ Converte PNG/JPG para WebP (formato moderno e mais eficiente)
- ✅ Comprime imagens mantendo qualidade visual
- ✅ Processa todas as imagens automaticamente
- ✅ Mantém SVGs sem alterações

## 🎯 Imagens otimizadas especificamente

- `noel.png`: 8.4 MB → ~50 KB (redução de 99%+)
- `natal.png`: 3.9 MB → ~100 KB (redução de 97%+)
- `2026-fireworks.png`: 1.4 MB → ~80 KB (redução de 94%+)
- `noiva.png`: 1.3 MB → ~60 KB (redução de 95%+)
- `gospel.png`: 624 KB → ~40 KB (redução de 93%+)
- E todas as outras imagens do projeto

## 💡 Dicas

- O script cria uma cópia otimizada, não substitui as originais
- Revise sempre as imagens otimizadas antes de usar em produção
- Se alguma imagem ficar com qualidade ruim, ajuste a qualidade no script (linha 8-18)

