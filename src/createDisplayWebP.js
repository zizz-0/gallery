const sharp = require("sharp");
const { mkdir } = require("fs/promises");
const path = require("path");

async function createDisplayWebP(inputPath, outputPath) {
  await mkdir(path.dirname(outputPath), { recursive: true });

  await sharp(inputPath)
    .rotate()
    .webp({ quality: 90 })
    .toFile(outputPath);
}

module.exports = createDisplayWebP;
