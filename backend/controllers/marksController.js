const pool = require("../config/database");
const { success, error } = require("../utils/response");

const createMark = async (req, res) => {
  const { student_id, subject, mark } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO marks (student_id, subject, mark) VALUES ($1, $2, $3) RETURNING *",
      [student_id, subject, mark],
    );
    success(res, "Mark added", result.rows[0], 201);
  } catch (err) {
    error(res, err.message);
  }
};

const getMarks = async (req, res) => {
  const studentId = req.params.student_id || req.query.student_id;
  try {
    let query = "SELECT * FROM marks";
    let params = [];
    if (studentId) {
      query += " WHERE student_id = $1";
      params = [studentId];
    }
    const result = await pool.query(query, params);
    success(res, "Marks retrieved", result.rows);
  } catch (err) {
    error(res, err.message);
  }
};

const updateMark = async (req, res) => {
  const { id } = req.params;
  const { subject, mark } = req.body;
  try {
    const result = await pool.query(
      "UPDATE marks SET subject = $1, mark = $2 WHERE id = $3 RETURNING *",
      [subject, mark, id],
    );
    if (result.rows.length === 0) {
      return error(res, "Mark not found", 404);
    }
    success(res, "Mark updated", result.rows[0]);
  } catch (err) {
    error(res, err.message);
  }
};

const deleteMark = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM marks WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      return error(res, "Mark not found", 404);
    }
    success(res, "Mark deleted");
  } catch (err) {
    error(res, err.message);
  }
};

module.exports = {
  createMark,
  getMarks,
  updateMark,
  deleteMark,
};
