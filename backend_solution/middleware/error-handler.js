const STATUS_BY_ERROR_NAME = {
  ValidationError: 400, // champ manquant ou invalide, e-mail déjà utilisé
  CastError: 400, // _id mal formé
  SyntaxError: 400, // JSON illisible
  MulterError: 400, // image trop lourde, mauvais nom de champ
  JsonWebTokenError: 401, // token absent ou faux
  TokenExpiredError: 401,
  VersionError: 409, // le livre a été modifié par une autre requête entre-temps
};

// Express reconnaît un gestionnaire d'erreurs à ses 4 paramètres.
// Avec Express 5, une erreur dans un contrôleur async arrive ici toute seule.
export function errorHandler(error, req, res, next) {
  const status = error.status ?? STATUS_BY_ERROR_NAME[error.name] ?? 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: error.message });
}
