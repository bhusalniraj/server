export const errorhandling = (err, res) => {
  if (err.name === "ValidationError") return res.status(400).send({ status: false, message: err.message });
  if (err.name === "CastError") return res.status(400).send({ status: false, message: "Invalid ID" });
  if (err.code === 11000) return res.status(409).send({ status: false, message: "Duplicate data" });
  if (err.name === "JsonWebTokenError") return res.status(401).send({ status: false, message: "Invalid token" });
  if (err.name === "TokenExpiredError") return res.status(401).send({ status: false, message: "Token expired" });
  if (err.name === "UnauthorizedError") return res.status(401).send({ status: false, message: "Unauthorized" });
  if (err.status === 404) return res.status(404).send({ status: false, message: "Not found" });

  return res.status(err.status || 500).send({ status: false, message: err.message || "Internal Server Error" });
};