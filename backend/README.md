# Student API

## Setup

1. Install dependencies: `npm install`

2. Set up PostgreSQL database and run `schema.sql`

3. Update `.env` with your database credentials

4. Run: `npm start`

## Endpoints

### Students

- POST /api/students - Create student (body: {name, email, age})
- GET /api/students?page=1&limit=10 - Get students with pagination
- GET /api/students/:id - Get student with marks
- PUT /api/students/:id - Update student (body: {name, email, age})
- DELETE /api/students/:id - Delete student

### Marks

- POST /api/marks - Add mark (body: {student_id, subject, mark})
- GET /api/marks?student_id=1 - Get marks (optional filter by student_id)
- PUT /api/marks/:id - Update mark (body: {subject, mark})
- DELETE /api/marks/:id - Delete mark
