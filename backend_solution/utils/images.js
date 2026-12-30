import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { httpError } from "./http-error.js";

export const IMAGES_FOLDER = path.join(import.meta.dirname, "..", "images");

// Compresse l'image, l'enregistre et renvoie son nom de fichier
export async function saveImage(buffer) {
  let optimized;
  try {
    optimized = await sharp(buffer)
      .rotate() // respecte l'orientation des photos de téléphone
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch (error) {
    throw httpError(400, error.message); // le fichier n'est pas une image lisible
  }

  const filename = `${randomUUID()}.webp`;
  await mkdir(IMAGES_FOLDER, { recursive: true });
  await writeFile(path.join(IMAGES_FOLDER, filename), optimized);
  return filename;
}

// Accepte un nom de fichier ou une imageUrl complète
export async function deleteImage(filenameOrUrl) {
  const filename = path.basename(filenameOrUrl);
  await rm(path.join(IMAGES_FOLDER, filename), { force: true });
}
