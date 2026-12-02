const { ExifTool } = require("exiftool-vendored");
const { readdir, readJson, writeJson } = require("fs-extra");
const path = require("path");
const { stat } = require("fs/promises");
const readline = require("readline");

const exiftool = new ExifTool();

const imagesDir = path.join(__dirname, "..", "public", "images");
const outputFile = path.join(__dirname, "data", "photos.json");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function userInput(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function formatExifDate(dateInput) {
  if (!dateInput) return "";

  const date = typeof dateInput === "string" ? new Date(dateInput.replace(/:/g, "-")) : new Date(dateInput);
  if (isNaN(date)) return "";

  const year = date.getFullYear();
  const day = date.getDate();
  const monthIndex = date.getMonth();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${monthNames[monthIndex]} ${day}, ${year}`;
}

(async () => {
  const files = await readdir(imagesDir);

  let existingPhotos = [];
  try {
    existingPhotos = await readJson(outputFile);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    console.log("No existing photos.json found. Creating a new one.");
  }

  const photoData = [...existingPhotos];

  let nextId = existingPhotos.length > 0
    ? Math.max(...existingPhotos.map((p) => p.id)) + 1
    : 1;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

    const filePath = path.join(imagesDir, file);
    const metadata = await exiftool.read(filePath);

    const fileStats = await stat(filePath);
    const fallbackDate = fileStats.birthtime || fileStats.ctime;

    const rawDate = metadata.CreateDate || metadata.DateTimeOriginal || fallbackDate.toISOString();
    const formattedDate = formatExifDate(rawDate);

    const width = metadata.ImageWidth || metadata.ExifImageWidth;
    const height = metadata.ImageHeight || metadata.ExifImageHeight;
    const orientation = width > height ? "landscape" : "portrait";

    const originalUrl = `images/${file}`;
    const displayFilename = `${path.parse(file).name}.webp`;
    const fullSizeUrl = `/images/fullsize-webp/${displayFilename}`;

    if (originalUrl == `images/me.jpg`) continue;
    if (originalUrl == `images/me1.JPG`) continue;
    if (originalUrl == `images/me2.JPG`) continue;
    if (originalUrl == `images/me3.JPG`) continue;
    if (originalUrl == `images/danger_sign.jpg`) continue;

    const existingIndex = photoData.findIndex(
      (photo) =>
        (photo.originalUrl || photo.fullSizeUrl)?.replace(/^\/+/, "") === originalUrl
    );
    const sourceThumbnailName =
      existingIndex >= 0 && photoData[existingIndex].thumbnailUrl
        ? path.basename(photoData[existingIndex].thumbnailUrl)
        : file;
    const thumbnailBaseName = path.parse(sourceThumbnailName).name;
    const thumbnailFilename = `${thumbnailBaseName}.webp`;
    const thumbnailUrl = `/images/thumbnails/${thumbnailFilename}`;

    if (existingIndex >= 0) {
      const existingPhoto = { ...photoData[existingIndex] };
      delete existingPhoto.displayUrl;
      photoData[existingIndex] = {
        ...existingPhoto,
        originalUrl,
        fullSizeUrl,
        thumbnailUrl,
        date: formattedDate || photoData[existingIndex].date,
        camera: metadata.Model || photoData[existingIndex].camera || "",
        lens: metadata.Lens || metadata.LensModel || photoData[existingIndex].lens || "",
        fstop: metadata.FNumber ? `ƒ/${metadata.FNumber}` : photoData[existingIndex].fstop || "",
        shutter: metadata.ShutterSpeed || metadata.ExposureTime || photoData[existingIndex].shutter || "",
        iso: metadata.ISO || photoData[existingIndex].iso || "",
        flash: (metadata.Flash?.includes("Fired") ? "On" : "Off") || photoData[existingIndex].flash || "",
        width: width || photoData[existingIndex].width,
        height: height || photoData[existingIndex].height,
        orientation: orientation || photoData[existingIndex].orientation,
      };
      continue;
    }

    let location = await userInput(`Enter location for ${file}: `);
    let caption = "";
    let highlight = await userInput(`Highlight ${file}? (y/n): `);
    let categoryInput = await userInput(`Category for ${file}? 1: animals 2: people 3: nature (for multiple, add a space between each number): `);

    let category = categoryInput
      .split(/\s+/)
      .map(num => parseInt(num, 10))
      .filter(num => !isNaN(num));

    const newPhoto = {
      id: nextId++,
      originalUrl,
      fullSizeUrl,
      thumbnailUrl,
      location: location,
      date: formattedDate,
      caption: caption,
      camera: metadata.Model || "",
      lens: metadata.Lens || metadata.LensModel || "",
      fstop: metadata.FNumber ? `ƒ/${metadata.FNumber}` : "",
      shutter: metadata.ShutterSpeed || metadata.ExposureTime || "",
      iso: metadata.ISO || "",
      flash: (metadata.Flash?.includes("Fired") ? "On" : "Off") || "",
      width,
      height,
      orientation,
      highlight: highlight,
      category: category
    };

    photoData.push(newPhoto);
  }

  await writeJson(outputFile, photoData, { spaces: 2 });
  await exiftool.end();
  rl.close();
  console.log("EXIF data updated");
})();
