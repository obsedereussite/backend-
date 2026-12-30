import express from "express";
import {
  createBook,
  deleteBook,
  getAllBooks,
  getBestRatedBooks,
  getOneBook,
  rateBook,
  updateBook,
} from "../controllers/book.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

export const bookRoutes = express.Router();

bookRoutes.get("/", getAllBooks);
bookRoutes.get("/bestrating", getBestRatedBooks); // avant "/:id", sinon "bestrating" serait pris pour un id
bookRoutes.get("/:id", getOneBook);

// auth passe avant upload : inutile de recevoir l'image d'un inconnu
bookRoutes.post("/", auth, upload, createBook);
bookRoutes.put("/:id", auth, upload, updateBook);
bookRoutes.delete("/:id", auth, deleteBook);
bookRoutes.post("/:id/rating", auth, rateBook);
