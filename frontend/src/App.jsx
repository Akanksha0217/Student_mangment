import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Import Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import StudentListView from "./components/StudentListView";
import CreateStudentView from "./components/CreateStudentView";
import StudentProfileView from "./components/StudentProfileView";

function App() {
  const [currentView, setCurrentView] = useState("list"); // 'list', 'create', 'profile'
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setIsSidebarOpen((prevState) => !prevState);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    if (view !== "profile") {
      setSelectedStudentId(null);
    }
    setIsSidebarOpen(false);
  };

  const handleViewDetails = (student) => {
    setSelectedStudentId(student.id);
    setCurrentView("profile");
  };

  const handleEditStudent = (student) => {
    setSelectedStudentId(student.id);
    setCurrentView("create");
  };

  const handleStudentCreated = () => {
    setCurrentView("list");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setSelectedStudentId(null);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "create":
        return <CreateStudentView onStudentCreated={handleStudentCreated} />;
      case "profile":
        return (
          <StudentProfileView
            studentId={selectedStudentId}
            onBack={handleBackToList}
          />
        );
      case "list":
      default:
        return (
          <StudentListView
            onViewDetails={handleViewDetails}
            onEditStudent={handleEditStudent}
          />
        );
    }
  };

  return (
    <div className="App">
      <Navbar
        onMenuClick={handleMenuClick}
        onViewChange={handleViewChange}
        currentView={currentView}
        selectedStudentId={selectedStudentId}
      />
      <div className="app-content">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={handleCloseSidebar}
          onViewChange={handleViewChange}
          currentView={currentView}
        />
        <main className="main-content">{renderCurrentView()}</main>
      </div>
    </div>
  );
}

export default App;
