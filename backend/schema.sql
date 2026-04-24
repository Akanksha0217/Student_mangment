-- Create database
CREATE DATABASE student_db;

-- Use the database
\c student_db;

-- Create students table
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  age INTEGER
);

-- Create marks table
CREATE TABLE marks (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  subject VARCHAR(100) NOT NULL,
  mark INTEGER NOT NULL CHECK (mark >= 0 AND mark <= 100)
);

-- Insert some sample data
INSERT INTO students (name, email, age) VALUES
('John Doe', 'john@example.com', 20),
('Jane Smith', 'jane@example.com', 22);

INSERT INTO marks (student_id, subject, mark) VALUES
(1, 'Math', 85),
(1, 'Science', 90),
(2, 'Math', 78),
(2, 'Science', 88);