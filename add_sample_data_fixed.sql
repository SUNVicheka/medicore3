-- Fixed Sample Data for MediCore Dashboard
-- This script adds realistic data WITHOUT explicit ID insertions
-- The database sequences will handle ID generation automatically

-- Insert additional patients (letting the database generate IDs automatically)
INSERT INTO patients (first_name, last_name, contact_number, date_of_birth, gender, city, country, blood_group, allergies, user_id, created_at, updated_at) VALUES
('Emma', 'Wilson', '0987654322', '1985-03-15', 'FEMALE', 'Phnom Penh', 'Cambodia', 'A+', 'Penicillin', 22, NOW(), NOW()),
('Michael', 'Brown', '0987654323', '1992-07-22', 'MALE', 'Siem Reap', 'Cambodia', 'O-', 'None', 23, NOW(), NOW()),
('Sarah', 'Davis', '0987654324', '1988-11-08', 'FEMALE', 'Battambang', 'Cambodia', 'B+', 'Shellfish', 24, NOW(), NOW()),
('David', 'Miller', '0987654325', '1995-05-30', 'MALE', 'Phnom Penh', 'Cambodia', 'AB+', 'Latex', 25, NOW(), NOW()),
('Lisa', 'Garcia', '0987654326', '1990-09-12', 'FEMALE', 'Kampong Cham', 'Cambodia', 'A-', 'None', 26, NOW(), NOW());

-- Insert corresponding users for the new patients (letting the database generate IDs automatically)
INSERT INTO users (email, first_name, last_name, password, gender, role_id) VALUES
('emma.wilson@email.com', 'Emma', 'Wilson', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3),
('michael.brown@email.com', 'Michael', 'Brown', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'MALE', 3),
('sarah.davis@email.com', 'Sarah', 'Davis', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3),
('david.miller@email.com', 'David', 'Miller', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'MALE', 3),
('lisa.garcia@email.com', 'Lisa', 'Garcia', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3);

-- Insert additional doctors (letting the database generate IDs automatically)
INSERT INTO doctors (first_name, last_name, email, password, contact_number, date_of_birth, gender, city, country, specialization, blood_group, user_id, doctor_id, created_at, updated_at) VALUES
('James', 'Anderson', 'james.anderson@hospital.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654331', '1980-12-03', 'MALE', 'Phnom Penh', 'Cambodia', 'Neurology', 'O+', 27, 4, NOW(), NOW()),
('Maria', 'Rodriguez', 'maria.rodriguez@hospital.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654332', '1975-08-18', 'FEMALE', 'Phnom Penh', 'Cambodia', 'Pediatrics', 'A+', 28, 5, NOW(), NOW()),
('Robert', 'Taylor', 'robert.taylor@hospital.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654333', '1982-04-25', 'MALE', 'Siem Reap', 'Cambodia', 'Orthopedics', 'B+', 29, 6, NOW(), NOW());

-- Insert corresponding users for the new doctors (letting the database generate IDs automatically)
INSERT INTO users (email, first_name, last_name, password, gender, role_id) VALUES
('james.anderson@hospital.com', 'Dr. James', 'Anderson', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'MALE', 2),
('maria.rodriguez@hospital.com', 'Dr. Maria', 'Rodriguez', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'FEMALE', 2),
('robert.taylor@hospital.com', 'Dr. Robert', 'Taylor', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'MALE', 2);

-- Insert additional appointments (letting the database generate IDs automatically)
-- Note: We need to reference the actual patient_id and doctor_id values that were generated
-- This is a simplified version - in practice, you might want to use subqueries to get the IDs

-- For appointments, we'll use a different approach since we need to reference existing records
-- First, let's get the patient and doctor IDs dynamically
INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-20 09:00:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sokha' AND p.last_name = 'Chann' AND d.first_name = 'Dr. John' AND d.last_name = 'Smith'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-25 14:30:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sokha' AND p.last_name = 'Chann' AND d.first_name = 'Dr. Jane' AND d.last_name = 'Doe'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-18 10:15:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sokha' AND p.last_name = 'Chann' AND d.first_name = 'Dr. Mike' AND d.last_name = 'Johnson'
LIMIT 1;

-- Add more appointments for other patients
INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-22 11:00:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sreyleak' AND p.last_name = 'Kim' AND d.first_name = 'Dr. John' AND d.last_name = 'Smith'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-19 15:45:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sreyleak' AND p.last_name = 'Kim' AND d.first_name = 'Dr. Jane' AND d.last_name = 'Doe'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-26 09:30:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sreyleak' AND p.last_name = 'Kim' AND d.first_name = 'Dr. Mike' AND d.last_name = 'Johnson'
LIMIT 1;

-- Add appointments for Emma Wilson
INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-21 13:00:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Emma' AND p.last_name = 'Wilson' AND d.first_name = 'Dr. John' AND d.last_name = 'Smith'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-17 16:20:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Emma' AND p.last_name = 'Wilson' AND d.first_name = 'Dr. Jane' AND d.last_name = 'Doe'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2024-01-28 08:45:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Emma' AND p.last_name = 'Wilson' AND d.first_name = 'Dr. Mike' AND d.last_name = 'Johnson'
LIMIT 1;

-- Add some past appointments for historical data
INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2023-12-15 10:00:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sokha' AND p.last_name = 'Chann' AND d.first_name = 'Dr. John' AND d.last_name = 'Smith'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2023-12-20 14:00:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sokha' AND p.last_name = 'Chann' AND d.first_name = 'Dr. Jane' AND d.last_name = 'Doe'
LIMIT 1;

INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
SELECT p.patient_id, d.id, '2023-12-10 09:30:00'::timestamp
FROM patients p, doctors d 
WHERE p.first_name = 'Sreyleak' AND p.last_name = 'Kim' AND d.first_name = 'Dr. John' AND d.last_name = 'Smith'
LIMIT 1;
