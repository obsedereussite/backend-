// Crée une erreur qui porte le code HTTP à renvoyer
export function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}
