module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ status: "ok", service: "neon-reflex", timestamp: new Date().toISOString() });
};