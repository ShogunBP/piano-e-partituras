import sharp from 'sharp';
import { readdir, stat, mkdir } from 'fs/promises';
import { join, dirname, extname, basename } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configurações de otimização por imagem (tamanho exato exibido para melhor performance)
const imageConfigs = {
  'noel.png': { width: 52, height: 52, quality: 80 }, // Tamanho exato exibido
  'natal.png': { width: 140, height: 140, quality: 80 }, // Tamanho exato exibido
  '2026-fireworks.png': { width: 224, height: 160, quality: 80 }, // Tamanho exato exibido
  'noiva.png': { width: 133, height: 280, quality: 80 }, // Tamanho exato exibido
  'gospel.png': { width: 65, height: 140, quality: 80 }, // Tamanho exato exibido
  'kit.png': { width: 112, height: 27, quality: 80 }, // Tamanho exato exibido
  'book.png': { width: 224, height: 140, quality: 80 }, // Tamanho exato exibido
  'icone.png': { width: 70, height: 70, quality: 85 }, // Tamanho exato exibido
  'icone-branco.png': { width: 70, height: 70, quality: 85 },
  'produtor.jpg': { width: 500, height: 667, quality: 80 }, // Reduzido para melhor performance
  'depoimentos-new.png': { width: 1200, height: 800, quality: 80 }, // Tamanho exato exibido
};

// Tamanhos padrão para imagens não especificadas
const defaultSizes = {
  small: { width: 200, height: 200, quality: 85 },
  medium: { width: 400, height: 400, quality: 85 },
  large: { width: 800, height: 800, quality: 85 },
};

async function optimizeImage(inputPath, outputPath, config) {
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log(`\n📸 Processando: ${basename(inputPath)}`);
    console.log(`   Tamanho original: ${metadata.width}x${metadata.height} (${(metadata.size / 1024).toFixed(2)} KB)`);
    
    let pipeline = image;
    
    // Redimensionar se necessário
    if (config.width && config.height) {
      pipeline = pipeline.resize(config.width, config.height, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 }
      });
      console.log(`   Redimensionando para: ${config.width}x${config.height}`);
    }
    
    // Converter para WebP
    const ext = extname(inputPath).toLowerCase();
    if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
      await pipeline
        .webp({ 
          quality: config.quality || 85,
          effort: 6 // Balance entre qualidade e velocidade
        })
        .toFile(outputPath);
      
      const outputStats = await stat(outputPath);
      const savings = ((metadata.size - outputStats.size) / metadata.size * 100).toFixed(1);
      console.log(`   ✅ WebP criado: ${(outputStats.size / 1024).toFixed(2)} KB (${savings}% menor)`);
    } else {
      // Para SVG, apenas copiar
      await pipeline.toFile(outputPath);
      console.log(`   ✅ Arquivo copiado`);
    }
    
    return true;
  } catch (error) {
    console.error(`   ❌ Erro ao processar ${inputPath}:`, error.message);
    return false;
  }
}

async function processDirectory(dir, outputDir, isChatsDir = false) {
  try {
    const files = await readdir(dir);
    let processed = 0;
    let skipped = 0;
    let errors = 0;
    
    for (const file of files) {
      const inputPath = join(dir, file);
      const stats = await stat(inputPath);
      
      if (stats.isDirectory()) {
        // Processar subdiretórios recursivamente
        const subOutputDir = join(outputDir, file);
        await mkdir(subOutputDir, { recursive: true });
        const result = await processDirectory(inputPath, subOutputDir, file === 'chats');
        processed += result.processed;
        skipped += result.skipped;
        errors += result.errors;
        continue;
      }
      
      const ext = extname(file).toLowerCase();
      if (!['.png', '.jpg', '.jpeg', '.svg'].includes(ext)) {
        continue;
      }
      
      // Determinar configuração
      let config = imageConfigs[file];
      
      // Para imagens de chat, usar tamanho pequeno
      if (isChatsDir && !config) {
        config = defaultSizes.small;
      }
      
      // Se não tem configuração específica, usar tamanho médio
      if (!config) {
        config = defaultSizes.medium;
      }
      
      // Criar nome do arquivo de saída (WebP para PNG/JPG, manter SVG)
      const baseName = basename(file, ext);
      const outputExt = ext === '.svg' ? '.svg' : '.webp';
      const outputPath = join(outputDir, `${baseName}${outputExt}`);
      
      const result = await optimizeImage(inputPath, outputPath, config);
      if (result) {
        processed++;
      } else {
        errors++;
      }
    }
    
    return { processed, skipped, errors };
  } catch (error) {
    console.error(`Erro ao processar diretório ${dir}:`, error.message);
    return { processed: 0, skipped: 0, errors: 1 };
  }
}

async function main() {
  const assetsDir = join(__dirname, '../src/assets');
  const outputDir = join(__dirname, '../src/assets-optimized');
  
  console.log('🚀 Iniciando otimização de imagens...\n');
  console.log(`📁 Diretório de origem: ${assetsDir}`);
  console.log(`📁 Diretório de saída: ${outputDir}\n`);
  
  // Criar diretório de saída
  await mkdir(outputDir, { recursive: true });
  
  // Processar todas as imagens
  const result = await processDirectory(assetsDir, outputDir);
  
  console.log('\n' + '='.repeat(50));
  console.log('📊 Resumo:');
  console.log(`   ✅ Processadas: ${result.processed}`);
  console.log(`   ⏭️  Ignoradas: ${result.skipped}`);
  console.log(`   ❌ Erros: ${result.errors}`);
  console.log('='.repeat(50));
  console.log('\n✨ Otimização concluída!');
  console.log('\n📝 Próximos passos:');
  console.log('   1. Revise as imagens em src/assets-optimized/');
  console.log('   2. Se estiver tudo ok, substitua as imagens originais');
  console.log('   3. Ou atualize os imports para usar as imagens otimizadas');
}

main().catch(console.error);

