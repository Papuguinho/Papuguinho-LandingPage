/**
 * optimize-media.mjs
 *
 * Otimiza as imagens PNG/JPG/WEBP da pasta src/assets/media/
 * convertendo-as para WebP com qualidade alta (90).
 *
 * SVG é ignorado — já são vetores e não precisam de conversão.
 *
 * Uso:
 *   npm run optimize:media
 */

import fs   from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MEDIA_DIR = path.resolve("src/assets/media");
const QUALITY   = 90;   // alto para preservar detalhes de logos

async function run() {
  if (!fs.existsSync(MEDIA_DIR)) {
    console.error(`Diretório não encontrado: ${MEDIA_DIR}`);
    process.exit(1);
  }

  const files = fs.readdirSync(MEDIA_DIR).filter((f) =>
    /\.(png|jpe?g|webp)$/i.test(f)
  );

  if (files.length === 0) {
    console.log("Nenhuma imagem PNG/JPG encontrada — nada a fazer.");
    return;
  }

  console.log(`🔍 ${files.length} imagem(ns) encontrada(s) em src/assets/media/\n`);

  for (const file of files) {
    const srcPath  = path.join(MEDIA_DIR, file);
    const destName = file.replace(/\.(png|jpe?g)$/i, ".webp");
    const destPath = path.join(MEDIA_DIR, destName);

    const inputBuf = fs.readFileSync(srcPath);
    const origSize = inputBuf.length;

    try {
      const meta = await sharp(inputBuf).metadata();

      const outputBuf = await sharp(inputBuf)
        .webp({ quality: QUALITY, effort: 6 })
        .toBuffer();

      const newSize  = outputBuf.length;
      const reduction = Math.round((1 - newSize / origSize) * 100);

      fs.writeFileSync(destPath, outputBuf);

      // Remove o original se a extensão mudou
      if (file !== destName) fs.unlinkSync(srcPath);

      const newMeta = await sharp(outputBuf).metadata();
      const arrow   = file !== destName ? `${file} ➔ ${destName}` : file;
      console.log(`✨ ${arrow}`);
      console.log(
        `   ${meta.width}x${meta.height} (${(origSize / 1024).toFixed(1)} KB)` +
        ` ➔ ${newMeta.width}x${newMeta.height} (${(newSize / 1024).toFixed(1)} KB)` +
        ` [${reduction > 0 ? `-${reduction}%` : "sem redução"}]\n`
      );
    } catch (err) {
      console.error(`❌ Erro ao processar ${file}: ${err.message}`);
    }
  }

  console.log("🎉 Concluído! Atualize os imports em src/data/mediaData.ts se os nomes mudaram.");
}

run();
