const { readJson } = require("fs-extra");
const path = require("path");
const createDisplayWebP = require("./createDisplayWebP");

const publicDir = path.join(__dirname, "..", "public");
const photosFile = path.join(__dirname, "data", "photos.json");

function publicFilePath(url) {
  return path.join(
    publicDir,
    url.replace(/^[/\\]+/, "").replace(/\//g, path.sep)
  );
}

async function generateDisplayWebPs() {
  const photos = await readJson(photosFile);

  for (const photo of photos) {
    const originalUrl = photo.originalUrl;
    if (!originalUrl || !photo.fullSizeUrl.endsWith(".webp")) {
      throw new Error(`Photo ${photo.id} is missing its original JPG or WebP URL`);
    }

    await createDisplayWebP(
      publicFilePath(originalUrl),
      publicFilePath(photo.fullSizeUrl)
    );
  }

  console.log(`Generated ${photos.length} full-size WebP images`);
}

generateDisplayWebPs().catch((error) => {
  console.error("Failed to generate full-size WebP images", error);
  process.exitCode = 1;
});
