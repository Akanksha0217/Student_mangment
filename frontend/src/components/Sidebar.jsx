import React from "react";
import "./Sidebar.css";

const Sidebar = ({ isOpen, currentView, onViewChange, onClose }) => {
  const menuItems = [
    {
      id: "list",
      label: "All Students",
      icon: "fas fa-list",
      description: "View all student records",
    },
    {
      id: "create",
      label: "Add Student",
      icon: "fas fa-plus",
      description: "Create new student record",
    },
    {
      id: "profile",
      label: "Student Profile",
      icon: "fas fa-user",
      description: "View student details",
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h5 className="sidebar-title">
            <i className="fas fa-graduation-cap me-2"></i>
            Navigation
          </h5>
          <button
            className="btn-close btn-close-white"
            onClick={onClose}
            aria-label="Close sidebar"
          />
        </div>

        <div className="sidebar-content">
          <nav className="sidebar-nav">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`sidebar-item ${currentView === item.id ? "active" : ""}`}
                onClick={() => {
                  onViewChange(item.id);
                  onClose(); // Close sidebar on mobile after selection
                }}
              >
                <div className="sidebar-item-icon">
                  <i className={item.icon}></i>
                </div>
                <div className="sidebar-item-content">
                  <div className="sidebar-item-title">{item.label}</div>
                  <div className="sidebar-item-description">
                    {item.description}
                  </div>
                </div>
                {currentView === item.id && (
                  <div className="sidebar-item-indicator">
                    <i className="fas fa-chevron-right"></i>
                  </div>
                )}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="sidebar-stats">
              <div className="stat-item">
                <div className="stat-number">150</div>
                <div className="stat-label">Total Students</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">85%</div>
                <div className="stat-label">Avg. Performance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
