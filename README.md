# Student Management System

A full-stack web application for managing student data with CRUD operations and marks tracking. Built with Node.js, Express, PostgreSQL, and React.

## Features

- **Student Management**: Add, view, edit, and delete student records
- **Marks Management**: Track student marks for different subjects
- **Table View**: Clean, responsive table displaying all students with action buttons
- **Student Details Modal**: Comprehensive student information display with enhanced UI
- **Pagination UI**: Bootstrap pagination with advanced styling and animations
- **Loading States**: Visual feedback during all data operations with animated spinners
- **Advanced Styling**: Modern glassmorphism design with gradients and animations
- **Responsive Design**: Mobile-first approach with Bootstrap 5 and custom breakpoints
- **Form Validation**: Client-side validation with visual feedback and icons
- **SweetAlert Notifications**: User-friendly success/error/warning messages
- **Micro-interactions**: Hover effects, button ripples, and smooth transitions
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Performance**: Optimized animations and efficient rendering
- **Cross-browser**: Compatible with modern browsers and devices
- **Normalized Database**: Proper relational database design

## Tech Stack

### Backend

- **Node.js** with Express.js
- **PostgreSQL** database
- **MVC Architecture** for organized code structure
- **Environment Configuration** with dotenv
- **Error Handling** middleware

### Frontend

- **React** with Vite
- **Bootstrap** for responsive design
- **Axios** for API calls
- **SweetAlert2** for user notifications
- **Font Awesome** icons

## Project Structure

```
student-management-system/
├── backend/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection
│   ├── controllers/
│   │   ├── studentsController.js # Student CRUD logic
│   │   └── marksController.js    # Marks CRUD logic
│   ├── middleware/
│   │   └── errorHandler.js       # Global error handling
│   ├── routes/
│   │   ├── students.js           # Student API routes
│   │   └── marks.js              # Marks API routes
│   ├── utils/
│   │   └── response.js           # Standardized API responses
│   ├── schema.sql                # Database schema
│   ├── server.js                 # Main server file
│   └── .env                      # Environment variables
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main React component
│   │   ├── App.css               # Custom styles
│   │   ├── main.jsx              # React entry point
│   │   └── index.html            # HTML template
│   └── package.json
├── .github/
│   └── copilot-instructions.md   # Copilot instructions
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a PostgreSQL database and update the `.env` file:

   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=student_management
   DB_USER=your_username
   DB_PASSWORD=your_password
   PORT=3000
   ```

4. Run the database schema:

   ```sql
   -- Execute the contents of schema.sql in your PostgreSQL database
   ```

5. Start the backend server:
   ```bash
   node server.js
   ```

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5173`

## API Endpoints

### Students

- `GET /api/students?page=1&limit=10` - Get all students with pagination
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Marks

- `GET /api/marks?student_id=1` - Get marks for a student
- `POST /api/marks` - Create new mark
- `PUT /api/marks/:id` - Update mark
- `DELETE /api/marks/:id` - Delete mark

## Database Schema

### Students Table

```sql
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  age INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Marks Table

```sql
CREATE TABLE marks (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  subject VARCHAR(100) NOT NULL,
  mark INTEGER NOT NULL CHECK (mark >= 0 AND mark <= 100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Usage

1. **Add Students**: Click "Add Student" button to create new student records with form validation and loading indicators
2. **View Student Details**: Click the eye icon in the Actions column to view comprehensive student information in a modal
3. **View Marks**: Click the chart icon in the Actions column to view/manage student marks
4. **Edit Students**: Click the edit icon to modify student information with real-time form validation
5. **Delete Students**: Click the trash icon to remove students with confirmation dialogs
6. **Pagination**: Navigate through student records using pagination controls at the bottom
7. **Table View**: Browse students in a responsive table format with sorting capabilities
8. **Loading States**: Visual feedback during all data operations and form submissions

## UI Components

- **Student Form (Create/Edit)**: Modal-based form with validation, icons, and loading states
- **Student List View**: Responsive table with hover effects, animations, and action buttons
- **Pagination UI**: Bootstrap pagination with gradient backgrounds and hover animations
- **Student Details Modal**: Enhanced student information display with avatar and card layouts
- **SweetAlert Notifications**: User-friendly success/error/warning messages with icons
- **Loading States**: Animated spinners and disabled states during async operations
- **Responsive UI**: Bootstrap 5 grid system with custom mobile optimizations

## Advanced Styling Features

### Visual Design

- **Glassmorphism**: Modern glass-like effects with backdrop blur and transparency
- **Gradient Backgrounds**: Dynamic color gradients throughout the interface
- **Advanced Animations**: Smooth transitions, hover effects, and micro-interactions
- **Typography**: Modern font stack with gradient text effects
- **Shadows & Depth**: Multi-layered shadows for realistic depth perception

### Interactive Elements

- **Button Effects**: Ripple effects, hover transformations, and gradient backgrounds
- **Form Controls**: Enhanced inputs with icons, focus states, and validation styling
- **Table Interactions**: Row hover effects, scaling animations, and color transitions
- **Modal Enhancements**: Glassmorphism modals with enhanced shadows and animations

### Responsive Features

- **Mobile Optimization**: Touch-friendly buttons and responsive layouts
- **Breakpoint Management**: Custom responsive behavior for different screen sizes
- **Flexible Grid**: Adaptive layouts that work on all devices
- **Performance**: Optimized animations for smooth performance on mobile devices

### Accessibility & UX

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: High contrast ratios for better readability
- **Reduced Motion**: Respects user preferences for reduced motion

## Testing

Import the `Student_Management_API.postman_collection.json` file into Postman to test all API endpoints.

## Features Overview

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: Changes reflect immediately in the UI
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Data Validation**: Input validation on both frontend and backend
- **Modern UI/UX**: Clean, intuitive interface with smooth animations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
