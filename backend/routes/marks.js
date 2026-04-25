const express = require("express");
const router = express.Router();
const {
  createMark,
  getMarks,
  updateMark,
  deleteMark,
} = require("../controllers/marksController");

router.post("/", createMark);
router.get("/", getMarks);
router.get("/student/:student_id", getMarks);
router.put("/:id", updateMark);
router.delete("/:id", deleteMark);

module.exports = router;
