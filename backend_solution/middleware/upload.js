import multer from "multer";

// L'image reste en mémoire : elle n'est écrite sur le disque qu'une fois
// l'utilisateur autorisé et l'image compressée (voir utils/images.js).
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 Mo
}).single("image");
