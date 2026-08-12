export function notFoundHandler(req, res) {
  res.status(404).json({ error: "Not found" });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === "ZodError") {
    return res.status(400).json({
      error: "Dữ liệu gửi lên không hợp lệ",
      details: err.issues,
    });
  }

  const status = err.status ?? 500;
  res.status(status).json({ error: err.message ?? "Internal server error" });
}
