const { readJson, writeJson } = require("fs-extra");
const { existsSync } = require("fs");
const { readdir, unlink } = require("fs/promises");
const path = require("path");
const createThumbnail = require("./createThumbnail");

const imagesDir = path.join(__dirname, "..", "public", "images");
const thumbnailsDir = path.join(imagesDir, "thumbnails");
const photosFile = path.join(__dirname, "data", "photos.json");

async function generateThumbnails() {
  const photos = await readJson(photosFile);
  const referencedFilenames = new Set(
    photos.map((photo) =>
      path.parse(path.basename(photo.thumbnailUrl || photo.fullSizeUrl)).name.toLowerCase()
    )
  );
  let generatedCount = 0;

  for (const photo of photos) {
    const sourceThumbnailName = path.basename(
      photo.thumbnailUrl || photo.fullSizeUrl
    );
    const thumbnailBaseName = path.parse(sourceThumbnailName).name;
    const thumbnailFilename = `${thumbnailBaseName}.webp`;
    const thumbnailPath = path.join(thumbnailsDir, thumbnailFilename);
    const legacyCandidates = [
      ...(path.extname(sourceThumbnailName).toLowerCase() === ".webp"
        ? []
        : [sourceThumbnailName]),
      `${thumbnailBaseName}.jpg`,
      `${thumbnailBaseName}.jpeg`,
      `${thumbnailBaseName}.png`,
    ];
    const legacyThumbnailPath = legacyCandidates
      .map((filename) => path.join(thumbnailsDir, filename))
      .find((filePath) => existsSync(filePath));

    if (legacyThumbnailPath || !existsSync(thumbnailPath)) {
      if (legacyThumbnailPath || !existsSync(thumbnailPath)) {
        const sourcePath = legacyThumbnailPath
          ? legacyThumbnailPath
          : path.join(imagesDir, path.basename(photo.fullSizeUrl));
        await createThumbnail(sourcePath, thumbnailPath);
      }
    }
    if (legacyThumbnailPath && legacyThumbnailPath !== thumbnailPath) {
      await unlink(legacyThumbnailPath);
    }
    photo.thumbnailUrl = `/images/thumbnails/${thumbnailFilename}`;
    generatedCount += 1;
  }

  const thumbnailFiles = await readdir(thumbnailsDir);
  for (const filename of thumbnailFiles) {
    if (
      referencedFilenames.has(path.parse(filename).name.toLowerCase()) ||
      ![".jpg", ".jpeg", ".png"].includes(path.extname(filename).toLowerCase())
    ) {
      continue;
    }

    const legacyThumbnailPath = path.join(thumbnailsDir, filename);
    const thumbnailFilename = `${path.parse(filename).name}.webp`;
    await createThumbnail(
      legacyThumbnailPath,
      path.join(thumbnailsDir, thumbnailFilename)
    );
    await unlink(legacyThumbnailPath);
    generatedCount += 1;
  }

  await writeJson(photosFile, photos, { spaces: 2 });
  console.log(`Generated ${generatedCount} WebP thumbnails`);
}

generateThumbnails().catch((error) => {
  console.error("Failed to generate thumbnails", error);
  process.exitCode = 1;
});
