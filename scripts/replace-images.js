import { readdir, copyFile, unlink, stat } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function replaceImages() {
  const optimizedDir = join(__dirname, '../src/assets-optimized');
  const assetsDir = join(__dirname, '../src/assets');
  
  console.log('🔄 Substituindo imagens originais pelas otimizadas...\n');
  
  async function processDirectory(dir, targetDir) {
    const files = await readdir(dir, { withFileTypes: true });
    
    for (const file of files) {
      const sourcePath = join(dir, file.name);
      const targetPath = join(targetDir, file.name);
      
      if (file.isDirectory()) {
        // Processar subdiretórios
        await processDirectory(sourcePath, targetPath);
        continue;
      }
      
      // Copiar arquivo otimizado sobre o original
      try {
        await copyFile(sourcePath, targetPath);
        const stats = await stat(sourcePath);
        console.log(`✅ ${file.name} (${(stats.size / 1024).toFixed(2)} KB)`);
      } catch (error) {
        console.error(`❌ Erro ao copiar ${file.name}:`, error.message);
      }
    }
  }
  
  await processDirectory(optimizedDir, assetsDir);
  
  console.log('\n✨ Substituição concluída!');
  console.log('\n⚠️  IMPORTANTE: Atualize os imports no código para usar .webp ao invés de .png/.jpg');
  console.log('   Exemplo: import img from "@/assets/noel.webp"');
}

replaceImages().catch(console.error);

