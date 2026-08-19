const express = require("express");
const {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
} = require("../controllers/confessionController");

const router = express.Router();

router.post("/", createConfession);
router.get("/", getAllConfessions);
router.get("/category/:cat", getConfessionsByCategory);
router.get("/:id", getConfessionById);
router.delete("/:id", deleteConfession);

module.exports = router;
