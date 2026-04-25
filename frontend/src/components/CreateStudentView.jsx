import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./CreateStudentView.css";

const CreateStudentView = ({ onStudentCreated }) => {
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const API_BASE = "http://localhost:3000/api/students";

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!form.age) {
      newErrors.age = "Age is required";
    } else if (form.age < 1 || form.age > 100) {
      newErrors.age = "Age must be between 1 and 100";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(API_BASE, form);
      Swal.fire("Success", "Student added successfully!", "success");

      // Reset form
      setForm({ name: "", email: "", age: "" });
      setErrors({});

      // Notify parent component
      if (onStudentCreated) {
        onStudentCreated();
      }
    } catch (err) {
      Swal.fire(
        "Error",
        err.response?.data?.message || "An error occurred",
        "error",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  return (
    <div className="create-student-view">
      <div className="view-header">
        <div className="header-content">
          <h2 className="view-title">
            <i className="fas fa-user-plus me-2"></i>Add New Student
          </h2>
          <p className="view-subtitle">
            Create a new student record in the system
          </p>
        </div>
      </div>

      <div className="view-content">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="create-form-container">
              <div className="form-header">
                <div className="form-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h3>Student Information</h3>
                <p>Fill in the details below to add a new student</p>
              </div>

              <form onSubmit={handleSubmit} className="create-form">
                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-user me-2"></i>Full Name
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-user"></i>
                    </span>
                    <input
                      type="text"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="Enter student's full name"
                      disabled={submitting}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">
                        <i className="fas fa-exclamation-circle me-1"></i>
                        {errors.name}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-envelope me-2"></i>Email Address
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="Enter email address"
                      disabled={submitting}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">
                        <i className="fas fa-exclamation-circle me-1"></i>
                        {errors.email}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-birthday-cake me-2"></i>Age
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-birthday-cake"></i>
                    </span>
                    <input
                      type="number"
                      className={`form-control ${errors.age ? "is-invalid" : ""}`}
                      name="age"
                      value={form.age}
                      onChange={handleInputChange}
                      placeholder="Enter age"
                      min="1"
                      max="100"
                      disabled={submitting}
                    />
                    {errors.age && (
                      <div className="invalid-feedback">
                        <i className="fas fa-exclamation-circle me-1"></i>
                        {errors.age}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setForm({ name: "", email: "", age: "" })}
                    disabled={submitting}
                  >
                    <i className="fas fa-undo me-1"></i>Reset
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Creating Student...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-plus me-1"></i>Add Student
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateStudentView;
