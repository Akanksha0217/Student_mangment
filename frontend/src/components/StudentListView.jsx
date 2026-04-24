import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./StudentListView.css";

const StudentListView = ({ onViewDetails, onEditStudent }) => {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  const API_BASE = "http://localhost:3000/api/students";

  useEffect(() => {
    fetchStudents();
  }, [page, sortBy, sortOrder]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        limit,
        sortBy,
        sortOrder,
        search: searchTerm,
      });

      const res = await axios.get(`${API_BASE}?${params}`);
      setStudents(res.data.data.students);
      setTotal(res.data.data.total);
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to load students", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchStudents();
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });
    if (result.isConfirmed) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        Swal.fire("Deleted!", "Student has been deleted.", "success");
        fetchStudents();
      } catch (err) {
        Swal.fire(
          "Error",
          err.response?.data?.message || "An error occurred",
          "error",
        );
      }
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="student-list-view">
      <div className="view-header">
        <div className="header-content">
          <h2 className="view-title">
            <i className="fas fa-users me-2"></i>All Students
          </h2>
          <p className="view-subtitle">Manage and view all student records</p>
        </div>

        <div className="header-actions">
          <form onSubmit={handleSearch} className="search-form">
            <div className="input-group">
              <span className="input-group-text">
                <i className="fas fa-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="view-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 text-muted">Loading students...</p>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th onClick={() => handleSort("id")} className="sortable">
                      ID
                      {sortBy === "id" && (
                        <i
                          className={`fas fa-sort-${sortOrder === "asc" ? "up" : "down"} ms-1`}
                        ></i>
                      )}
                    </th>
                    <th onClick={() => handleSort("name")} className="sortable">
                      Name
                      {sortBy === "name" && (
                        <i
                          className={`fas fa-sort-${sortOrder === "asc" ? "up" : "down"} ms-1`}
                        ></i>
                      )}
                    </th>
                    <th
                      onClick={() => handleSort("email")}
                      className="sortable"
                    >
                      Email
                      {sortBy === "email" && (
                        <i
                          className={`fas fa-sort-${sortOrder === "asc" ? "up" : "down"} ms-1`}
                        ></i>
                      )}
                    </th>
                    <th onClick={() => handleSort("age")} className="sortable">
                      Age
                      {sortBy === "age" && (
                        <i
                          className={`fas fa-sort-${sortOrder === "asc" ? "up" : "down"} ms-1`}
                        ></i>
                      )}
                    </th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-5">
                        <div className="empty-state">
                          <i
                            className="fas fa-users text-muted mb-3"
                            style={{ fontSize: "3rem" }}
                          ></i>
                          <h5 className="text-muted">No students found</h5>
                          <p className="text-muted">
                            Try adjusting your search criteria
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>
                          <div className="student-name">
                            <div className="avatar-circle">
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            {student.name}
                          </div>
                        </td>
                        <td>{student.email}</td>
                        <td>
                          <span className="age-badge">{student.age} years</span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn btn-outline-info btn-sm"
                              onClick={() => onViewDetails(student)}
                              title="View Details"
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => onEditStudent(student)}
                              title="Edit"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDelete(student.id)}
                              title="Delete"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <nav className="mt-4">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setPage(page - 1)}
                    >
                      <i className="fas fa-chevron-left me-1"></i>Previous
                    </button>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <li
                        key={p}
                        className={`page-item ${p === page ? "active" : ""}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setPage(p)}
                        >
                          {p}
                        </button>
                      </li>
                    ),
                  )}
                  <li
                    className={`page-item ${page === totalPages ? "disabled" : ""}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setPage(page + 1)}
                    >
                      Next<i className="fas fa-chevron-right ms-1"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default StudentListView;
