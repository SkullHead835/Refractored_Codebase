const confessionService = require("../services/confessionService");

function createConfession(req, res) {
  const result = confessionService.createConfession(req.body);
  if (!result.success) return res.status(result.status).json(result.body);
  return res.status(201).json(result.confession);
}

function getAllConfessions(req, res) {
  return res.json(confessionService.getAllConfessions());
}

function getConfessionById(req, res) {
  const result = confessionService.getConfessionById(req.params.id);
  if (!result.success) return res.status(result.status).json(result.body);
  return res.json(result.confession);
}

function getConfessionsByCategory(req, res) {
  const result = confessionService.getConfessionsByCategory(req.params.cat);
  if (!result.success) return res.status(result.status).json(result.body);
  return res.json(result.confessions);
}

function deleteConfession(req, res) {
  const result = confessionService.deleteConfession(
    req.params.id,
    req.headers["x-delete-token"]
  );
  if (!result.success) return res.status(result.status).json(result.body);
  return res.json(result.body);
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
};
