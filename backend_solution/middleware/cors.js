// Le front-end (port 3000) et l'API (port 4000) sont deux origines différentes :
// sans ces en-têtes, le navigateur bloque les réponses de l'API.
export function cors(req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  next();
}
