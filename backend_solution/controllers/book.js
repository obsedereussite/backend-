import { Book } from "../models/Book.js";
import { httpError } from "../utils/http-error.js";
import { deleteImage, saveImage } from "../utils/images.js";

// Avec une image, le livre arrive en texte dans req.body.book ; sinon, directement
// dans req.body. On ne garde que les champs modifiables : userId, ratings et
// averageRating envoyés par le client sont ignorés.
function readBookFields(req) {
  const data = req.body?.book ? JSON.parse(req.body.book) : req.body;
  const { title, author, year, genre } = data ?? {};
  return { title, author, year, genre };
}

function imageUrl(req, filename) {
  return `${req.protocol}://${req.get("host")}/images/${filename}`;
}

async function findBook(id) {
  const book = await Book.findById(id);
  if (!book) throw httpError(404, "Livre non trouvé");
  return book;
}

async function findOwnBook(id, userId) {
  const book = await findBook(id);
  if (book.userId !== userId) throw httpError(403, "403: unauthorized request");
  return book;
}

export async function getAllBooks(req, res) {
  res.status(200).json(await Book.find());
}

export async function getOneBook(req, res) {
  res.status(200).json(await findBook(req.params.id));
}

export async function getBestRatedBooks(req, res) {
  const books = await Book.find().sort({ averageRating: -1 }).limit(3);
  res.status(200).json(books);
}

export async function createBook(req, res) {
  const book = new Book({
    ...readBookFields(req),
    userId: req.auth.userId,
    ratings: [],
    averageRating: 0,
  });

  const filename = req.file && (await saveImage(req.file.buffer));
  if (filename) book.imageUrl = imageUrl(req, filename);

  try {
    await book.save();
  } catch (error) {
    if (filename) await deleteImage(filename); // ne pas laisser d'image orpheline
    throw error;
  }
  res.status(201).json({ message: "Livre enregistré" });
}

export async function updateBook(req, res) {
  const book = await findOwnBook(req.params.id, req.auth.userId);
  const oldImageUrl = book.imageUrl;
  book.set(readBookFields(req));

  const filename = req.file && (await saveImage(req.file.buffer));
  if (filename) book.imageUrl = imageUrl(req, filename);

  try {
    await book.save();
  } catch (error) {
    if (filename) await deleteImage(filename);
    throw error;
  }
  if (filename) await deleteImage(oldImageUrl); // l'ancienne image ne sert plus
  res.status(200).json({ message: "Livre modifié" });
}

export async function deleteBook(req, res) {
  const book = await findOwnBook(req.params.id, req.auth.userId);
  await book.deleteOne();
  await deleteImage(book.imageUrl);
  res.status(200).json({ message: "Livre supprimé" });
}

export async function rateBook(req, res) {
  const { userId } = req.auth; // celui du token, pas celui du corps : on ne note pas à la place d'un autre
  const book = await findBook(req.params.id);
  if (book.ratings.some((rating) => rating.userId === userId)) {
    throw httpError(400, "Vous avez déjà noté ce livre");
  }

  book.ratings.push({ userId, grade: req.body?.rating });
  const total = book.ratings.reduce((sum, rating) => sum + rating.grade, 0);
  book.averageRating = Math.round((total / book.ratings.length) * 10) / 10; // une décimale

  await book.save();
  res.status(200).json(book);
}
