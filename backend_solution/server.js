import mongoose from "mongoose";
import { app } from "./app.js";

const port = 4000;

try {
  await mongoose.connect(process.env.url_mongo_database);
  console.log("Connexion à MongoDB réussie, base :", mongoose.connection.name);

  // 127.0.0.1 : l'API n'est joignable que depuis cette machine
  app.listen(port, "127.0.0.1", (error) => {
    if (error) {
      console.error("Impossible d'ouvrir le port :", error);
      process.exit(1);
    }
    console.log(`API disponible sur http://localhost:${port}`);
  });
} catch (error) {
  console.error("Connexion à MongoDB échouée :", error);
  process.exit(1);
}
