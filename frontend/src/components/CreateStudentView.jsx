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
      title: "Delete Student?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Delete",
    });

    if (result.isConfirmed) {
      await axios.delete(`${API_BASE}/${id}`);
      Swal.fire("Deleted!", "Student removed", "success");
      fetchStudents();
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="student-page">
      {/* HEADER */}
      <div className="header">
        <div>
          <h2>👨‍🎓 Student Management</h2>
          <p>Manage all student records</p>
        </div>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      {/* TABLE */}
      <div className="table-card">
        {loading ? (
          <div className="loader">Loading...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort("id")}>ID</th>
                <th onClick={() => handleSort("name")}>Name</th>
                <th>Email</th>
                <th onClick={() => handleSort("age")}>Age</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty">
                    No students found
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>

                    <td className="name-cell">
                      <div className="avatar">{s.name[0]}</div>
                      {s.name}
                    </td>

                    <td>{s.email}</td>

                    <td>
                      <span className="badge">{s.age}</span>
                    </td>

                    <td>
                      <div className="actions">
                        <button onClick={() => onViewDetails(s)}>👁</button>
                        <button onClick={() => onEditStudent(s)}>✏️</button>
                        <button onClick={() => handleDelete(s.id)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StudentListView;
