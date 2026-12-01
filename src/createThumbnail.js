const sharp = require("sharp");
const { mkdir } = require("fs/promises");
const path = require("path");

async function createThumbnail(inputPath, outputPath) {
  await mkdir(path.dirname(outputPath), { recursive: true });

  await sharp(inputPath)
    .rotate()
    .resize({
      width: 700,
      height: 700,
      fit: "cover",
      position: sharp.strategy.attention,
    })
    .webp({ quality: 82 })
    .toFile(outputPath);
}

module.exports = createThumbnail;
