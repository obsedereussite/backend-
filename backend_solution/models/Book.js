import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    grade: { type: Number, required: true, min: 0, max: 5 },
  },
  { _id: false }
);

const bookSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    imageUrl: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    ratings: [ratingSchema],
    averageRating: { type: Number, default: 0 },
  },
  // Refuse un save() si le livre a changé depuis sa lecture : deux notes envoyées
  // en même temps ne peuvent pas fausser la moyenne ni compter deux fois.
  { optimisticConcurrency: true }
);

export const Book = mongoose.model("Book", bookSchema);
