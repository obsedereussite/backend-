import mongoose from "mongoose";
import uniqueValidator from "mongoose-unique-validator";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // mot de passe haché, jamais en clair
});

// Transforme un e-mail en double en erreur de validation claire
userSchema.plugin(uniqueValidator);

export const User = mongoose.model("User", userSchema);
