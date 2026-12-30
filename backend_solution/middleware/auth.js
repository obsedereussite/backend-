import jwt from "jsonwebtoken";

// En-tête attendu : "Authorization: Bearer <token>"
export function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  // verify lance une erreur si le token est absent, faux ou expiré
  const { userId } = jwt.verify(token, process.env.JWT_SECRET);
  req.auth = { userId };
  next();
}
