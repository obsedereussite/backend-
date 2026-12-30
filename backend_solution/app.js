import express from "express";
import { cors } from "./middleware/cors.js";
import { errorHandler } from "./middleware/error-handler.js";
import { bookRoutes } from "./routes/book.js";
import { userRoutes } from "./routes/user.js";
import { IMAGES_FOLDER } from "./utils/images.js";

export const app = express();

app.use(cors);
app.use(express.json()); // transforme le corps JSON des requêtes en req.body

app.use("/images", express.static(IMAGES_FOLDER));
app.use("/api/auth", userRoutes);
app.use("/api/books", bookRoutes);

// Toujours en dernier : reçoit les erreurs de toutes les routes ci-dessus
app.use(errorHandler);
