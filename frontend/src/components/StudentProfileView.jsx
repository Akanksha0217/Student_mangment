import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./StudentProfileView.css";

const StudentProfileView = ({ studentId, onBack }) => {
  const [student, setStudent] = useState(null);
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", email: "", age: "" });
  const [errors, setErrors] = useState({});
  const [newMark, setNewMark] = useState({ subject: "", mark: "" });
  const [markErrors, setMarkErrors] = useState({});
  const [addingMark, setAddingMark] = useState(false);

  const API_BASE = "http://localhost:3000/api";

  useEffect(() => {
    if (studentId) {
      fetchStudentData();
    } else {
      setLoading(false);
      setStudent(null);
    }
  }, [studentId]);

  const fetchStudentData = async () => {
    setLoading(true);
    try {
      const [studentRes, marksRes] = await Promise.all([
        axios.get(`${API_BASE}/students/${studentId}`),
        axios.get(`${API_BASE}/marks/student/${studentId}`),
      ]);

      setStudent(studentRes.data.data);
      setMarks(marksRes.data.data || []);
      setEditForm({
        name: studentRes.data.data.name,
        email: studentRes.data.data.email,
        age: studentRes.data.data.age,
      });
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to load student data", "error");
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!editForm.name.trim()) {
      newErrors.name = "Name is required";
    } else if (editForm.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!editForm.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(editForm.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!editForm.age) {
      newErrors.age = "Age is required";
    } else if (editForm.age < 1 || editForm.age > 100) {
      newErrors.age = "Age must be between 1 and 100";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateMarkForm = () => {
    const newErrors = {};

    if (!newMark.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (newMark.mark === "" || newMark.mark === null) {
      newErrors.mark = "Score is required";
    } else if (Number(newMark.mark) < 0 || Number(newMark.mark) > 100) {
      newErrors.mark = "Score must be between 0 and 100";
    }

    setMarkErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMarkInputChange = (e) => {
    const { name, value } = e.target;
    setNewMark({ ...newMark, [name]: value });
    if (markErrors[name]) {
      setMarkErrors({ ...markErrors, [name]: "" });
    }
  };

  const handleAddMark = async (e) => {
    e.preventDefault();

    if (!validateMarkForm()) {
      return;
    }

    setAddingMark(true);
    try {
      await axios.post(`${API_BASE}/marks`, {
        student_id: studentId,
        subject: newMark.subject,
        mark: Number(newMark.mark),
      });

      Swal.fire("Success", "Mark added successfully!", "success");
      setNewMark({ subject: "", mark: "" });
      setMarkErrors({});
      fetchStudentData();
    } catch (err) {
      Swal.fire(
        "Error",
        err.response?.data?.message || "Unable to add mark",
        "error",
      );
    } finally {
      setAddingMark(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await axios.put(`${API_BASE}/students/${studentId}`, editForm);
      Swal.fire("Success", "Student updated successfully!", "success");
      setEditing(false);
      fetchStudentData();
    } catch (err) {
      Swal.fire(
        "Error",
        err.response?.data?.message || "An error occurred",
        "error",
      );
    }
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the student and all their marks. This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${API_BASE}/students/${studentId}`);
        Swal.fire("Deleted!", "Student has been deleted.", "success");
        onBack();
      } catch (err) {
        Swal.fire(
          "Error",
          err.response?.data?.message || "An error occurred",
          "error",
        );
      }
    }
  };

  const calculateAverage = () => {
    if (marks.length === 0) return 0;
    const total = marks.reduce((sum, mark) => sum + mark.mark, 0);
    return (total / marks.length).toFixed(2);
  };

  const getGrade = (score) => {
    if (score >= 90) return { grade: "A", color: "#28a745" };
    if (score >= 80) return { grade: "B", color: "#17a2b8" };
    if (score >= 70) return { grade: "C", color: "#ffc107" };
    if (score >= 60) return { grade: "D", color: "#fd7e14" };
    return { grade: "F", color: "#dc3545" };
  };

  if (loading) {
    return (
      <div className="student-profile-view">
        <div className="loading-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Loading student profile...</p>
        </div>
      </div>
    );
  }

  if (!studentId) {
    return (
      <div className="student-profile-view">
        <div className="error-container">
          <i
            className="fas fa-user-slash text-muted mb-3"
            style={{ fontSize: "3rem" }}
          ></i>
          <h4 className="text-muted">No student selected</h4>
          <p className="text-muted">
            Select a student from the list to view profile details.
          </p>
          <button className="btn btn-primary mt-3" onClick={onBack}>
            <i className="fas fa-arrow-left me-2"></i>Back to Students
          </button>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="student-profile-view">
        <div className="error-container">
          <i
            className="fas fa-user-times text-muted mb-3"
            style={{ fontSize: "3rem" }}
          ></i>
          <h4 className="text-muted">Student not found</h4>
          <button className="btn btn-primary mt-3" onClick={onBack}>
            <i className="fas fa-arrow-left me-2"></i>Back to Students
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="student-profile-view">
      <div className="view-header">
        <button className="btn btn-outline-secondary back-btn" onClick={onBack}>
          <i className="fas fa-arrow-left me-2"></i>Back to Students
        </button>
        <div className="header-content">
          <h2 className="view-title">
            <i className="fas fa-user me-2"></i>Student Profile
          </h2>
          <p className="view-subtitle">
            Detailed information and academic records
          </p>
        </div>
      </div>

      <div className="profile-content">
        <div className="row">
          {/* Student Information Card */}
          <div className="col-lg-4 mb-4">
            <div className="profile-card">
              <div className="card-header">
                <div className="avatar-section">
                  <div className="avatar-circle">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="avatar-info">
                    <h4>{student.name}</h4>
                    <p>Student ID: {student.id}</p>
                  </div>
                </div>
              </div>

              <div className="card-body">
                {editing ? (
                  <form onSubmit={handleUpdate}>
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        value={editForm.name}
                        onChange={(e) =>
                          setEditForm({ ...editForm, name: e.target.value })
                        }
                      />
                      {errors.name && (
                        <div className="invalid-feedback">{errors.name}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        value={editForm.email}
                        onChange={(e) =>
                          setEditForm({ ...editForm, email: e.target.value })
                        }
                      />
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Age</label>
                      <input
                        type="number"
                        className={`form-control ${errors.age ? "is-invalid" : ""}`}
                        value={editForm.age}
                        onChange={(e) =>
                          setEditForm({ ...editForm, age: e.target.value })
                        }
                      />
                      {errors.age && (
                        <div className="invalid-feedback">{errors.age}</div>
                      )}
                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setEditing(false)}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Update
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div className="info-content">
                        <label>Email</label>
                        <span>{student.email}</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-birthday-cake"></i>
                      </div>
                      <div className="info-content">
                        <label>Age</label>
                        <span>{student.age} years old</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-calendar-alt"></i>
                      </div>
                      <div className="info-content">
                        <label>Joined</label>
                        <span>
                          {student.created_at
                            ? new Date(student.created_at).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>
                    </div>

                    <div className="card-actions">
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => setEditing(true)}
                      >
                        <i className="fas fa-edit me-1"></i>Edit Profile
                      </button>
                      <button
                        className="btn btn-outline-danger"
                        onClick={handleDelete}
                      >
                        <i className="fas fa-trash me-1"></i>Delete Student
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Academic Records */}
          <div className="col-lg-8">
            <div className="academic-card">
              <div className="card-header">
                <h4>
                  <i className="fas fa-chart-line me-2"></i>Academic Performance
                </h4>
                <div className="stats-summary">
                  <div className="stat-item">
                    <span className="stat-value">{marks.length}</span>
                    <span className="stat-label">Subjects</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{calculateAverage()}</span>
                    <span className="stat-label">Average</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">
                      {marks.length > 0
                        ? getGrade(parseFloat(calculateAverage())).grade
                        : "N/A"}
                    </span>
                    <span className="stat-label">Grade</span>
                  </div>
                </div>
              </div>

              <div className="marks-form">
                <form
                  className="row g-3 align-items-end"
                  onSubmit={handleAddMark}
                >
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        className={`form-control ${markErrors.subject ? "is-invalid" : ""}`}
                        value={newMark.subject}
                        onChange={handleMarkInputChange}
                        placeholder="Enter subject"
                      />
                      {markErrors.subject && (
                        <div className="invalid-feedback">
                          {markErrors.subject}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label">Score</label>
                      <input
                        type="number"
                        name="mark"
                        min="0"
                        max="100"
                        className={`form-control ${markErrors.mark ? "is-invalid" : ""}`}
                        value={newMark.mark}
                        onChange={handleMarkInputChange}
                        placeholder="Enter score"
                      />
                      {markErrors.mark && (
                        <div className="invalid-feedback">
                          {markErrors.mark}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-md-2">
                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                      disabled={addingMark}
                    >
                      {addingMark ? "Adding..." : "Add Mark"}
                    </button>
                  </div>
                </form>
              </div>

              <div className="card-body">
                {marks.length === 0 ? (
                  <div className="empty-state">
                    <i
                      className="fas fa-book-open text-muted mb-3"
                      style={{ fontSize: "3rem" }}
                    ></i>
                    <h5 className="text-muted">No academic records found</h5>
                    <p className="text-muted">
                      This student hasn't been assigned any marks yet.
                    </p>
                  </div>
                ) : (
                  <div className="marks-table">
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Subject</th>
                            <th>Score</th>
                            <th>Grade</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {marks.map((mark) => {
                            const gradeInfo = getGrade(mark.mark);
                            return (
                              <tr key={mark.id}>
                                <td>
                                  <div className="subject-name">
                                    <i className="fas fa-book me-2"></i>
                                    {mark.subject}
                                  </div>
                                </td>
                                <td>
                                  <span
                                    className="score-badge"
                                    style={{ backgroundColor: gradeInfo.color }}
                                  >
                                    {mark.mark}%
                                  </span>
                                </td>
                                <td>
                                  <span
                                    className="grade-badge"
                                    style={{
                                      color: gradeInfo.color,
                                      borderColor: gradeInfo.color,
                                    }}
                                  >
                                    {gradeInfo.grade}
                                  </span>
                                </td>
                                <td>
                                  {mark.created_at
                                    ? new Date(
                                        mark.created_at,
                                      ).toLocaleDateString()
                                    : "N/A"}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileView;
