const pool = require("../config/database");
const { success, error } = require("../utils/response");

const createStudent = async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO students (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [name, email, age],
    );
    success(res, "Student created", result.rows[0], 201);
  } catch (err) {
    error(res, err.message);
  }
};

const getStudents = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;
  try {
    const students = await pool.query(
      "SELECT * FROM students ORDER BY id LIMIT $1 OFFSET $2",
      [limit, offset],
    );
    const total = await pool.query("SELECT COUNT(*) FROM students");
    success(res, "Students retrieved", {
      students: students.rows,
      total: parseInt(total.rows[0].count),
      page: parseInt(page),
      limit: parseInt(limit),
    });
  } catch (err) {
    error(res, err.message);
  }
};

const getStudentById = async (req, res) => {
  const { id } = req.params;
  try {
    const student = await pool.query("SELECT * FROM students WHERE id = $1", [
      id,
    ]);
    if (student.rows.length === 0) {
      return error(res, "Student not found", 404);
    }
    const marks = await pool.query(
      "SELECT * FROM marks WHERE student_id = $1",
      [id],
    );
    success(res, "Student retrieved", {
      ...student.rows[0],
      marks: marks.rows,
    });
  } catch (err) {
    error(res, err.message);
  }
};

const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  try {
    const result = await pool.query(
      "UPDATE students SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *",
      [name, email, age, id],
    );
    if (result.rows.length === 0) {
      return error(res, "Student not found", 404);
    }
    success(res, "Student updated", result.rows[0]);
  } catch (err) {
    error(res, err.message);
  }
};

const deleteStudent = async (req, res) => {
  const { id } = req.params;
  try {
    // Delete marks first due to fk
    await pool.query("DELETE FROM marks WHERE student_id = $1", [id]);
    const result = await pool.query(
      "DELETE FROM students WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      return error(res, "Student not found", 404);
    }
    success(res, "Student deleted");
  } catch (err) {
    error(res, err.message);
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
