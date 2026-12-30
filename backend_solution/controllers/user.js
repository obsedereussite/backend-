import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { httpError } from "../utils/http-error.js";

// N'accepte que du texte : un objet comme { "$ne": null } deviendrait
// une condition de recherche MongoDB.
function readCredentials(req) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    throw httpError(400, "email et password sont obligatoires");
  }
  return { email, password };
}

export async function signup(req, res) {
  const { email, password } = readCredentials(req);
  const hash = await bcrypt.hash(password, 10);
  await new User({ email, password: hash }).save();
  res.status(201).json({ message: "Utilisateur créé" });
}

export async function login(req, res) {
  const { email, password } = readCredentials(req);
  const user = await User.findOne({ email });

  // Même message dans les deux cas : ne pas révéler si l'e-mail existe
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw httpError(401, "Paire identifiant/mot de passe incorrecte");
  }

  const userId = user._id.toString();
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "24h" });
  res.status(200).json({ userId, token });
}
