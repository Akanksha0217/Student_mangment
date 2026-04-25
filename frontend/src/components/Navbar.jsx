import React from "react";
import "./Navbar.css";

const Navbar = ({
  onMenuClick,
  currentView,
  onViewChange,
  selectedStudentId,
}) => {
  const isProfileDisabled = !selectedStudentId;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow">
      <div className="container-fluid">
        <button
          className="btn btn-link text-white me-3 d-lg-none"
          onClick={onMenuClick}
        >
          <i className="fas fa-bars"></i>
        </button>

        <a className="navbar-brand fw-bold" href="#">
          <i className="fas fa-graduation-cap me-2"></i>Student Management
        </a>

        <div className="dropdown ms-3">
          <button
            className="btn btn-outline-light dropdown-toggle"
            type="button"
            id="userDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="fas fa-user-circle me-2"></i>Admin
          </button>
          <ul
            className="dropdown-menu dropdown-menu-end"
            aria-labelledby="userDropdown"
          >
            <li>
              <a className="dropdown-item" href="#">
                <i className="fas fa-user me-2"></i>Profile
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                <i className="fas fa-cog me-2"></i>Settings
              </a>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <a className="dropdown-item" href="#">
                <i className="fas fa-sign-out-alt me-2"></i>Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
