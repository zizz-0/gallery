const sharp = require("sharp");
const { mkdir } = require("fs/promises");
const path = require("path");

async function createDisplayWebP(inputPath, outputPath) {
  await mkdir(path.dirname(outputPath), { recursive: true });

  await sharp(inputPath)
    .rotate()
    .resize({
      width: 3200,
      height: 3200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 86 })
    .toFile(outputPath);
}

module.exports = createDisplayWebP;
