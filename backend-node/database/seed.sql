INSERT INTO schools (name, email) VALUES ('Success High School, Lagos', 'admin@success.edu.ng') ON CONFLICT DO NOTHING;
INSERT INTO students (name, school_name, class_name, status) VALUES
('Chiamaka Okonkwo','Success High School, Lagos','SS2','Active'),
('Musa Abdullahi','Graceland Nursery & Primary, Abuja','Primary 5','Active'),
('Fatima Bello','Bright Future University','Year 2','Active');
INSERT INTO fees (student_name, amount, status) VALUES
('Chiamaka Okonkwo', 250000, 'Paid'),
('Musa Abdullahi', 120000, 'Outstanding');
INSERT INTO library_books (title, author, category, available, total) VALUES
('New General Mathematics','M.F. Macrae','Mathematics',12,20),
('Things Fall Apart','Chinua Achebe','Literature',3,8);