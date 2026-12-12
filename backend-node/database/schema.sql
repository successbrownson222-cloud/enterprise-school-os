-- Enterprise School OS - PostgreSQL Schema
CREATE TABLE IF NOT EXISTS schools (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  school_id INT REFERENCES schools(id),
  name VARCHAR(255) NOT NULL,
  school_name VARCHAR(255),
  class_name VARCHAR(100),
  status VARCHAR(50) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS staff (
  id SERIAL PRIMARY KEY,
  school_id INT REFERENCES schools(id),
  name VARCHAR(255) NOT NULL,
  role VARCHAR(100),
  subject VARCHAR(100),
  status VARCHAR(50) DEFAULT 'Active'
);

CREATE TABLE IF NOT EXISTS exams (
  id SERIAL PRIMARY KEY,
  subject VARCHAR(255) NOT NULL,
  class_name VARCHAR(100),
  exam_date DATE,
  status VARCHAR(50) DEFAULT 'Scheduled'
);

CREATE TABLE IF NOT EXISTS results (
  id SERIAL PRIMARY KEY,
  student_name VARCHAR(255),
  subject VARCHAR(255),
  score INT,
  grade VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS fees (
  id SERIAL PRIMARY KEY,
  student_name VARCHAR(255) NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'Outstanding',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hostel_rooms (
  id SERIAL PRIMARY KEY,
  room_name VARCHAR(255),
  room_type VARCHAR(100),
  occupied INT DEFAULT 0,
  capacity INT DEFAULT 4,
  status VARCHAR(50) DEFAULT 'Available'
);

CREATE TABLE IF NOT EXISTS library_books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255),
  category VARCHAR(100),
  available INT DEFAULT 0,
  total INT DEFAULT 0
);