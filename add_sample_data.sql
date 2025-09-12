-- Additional Sample Data for MediCore Dashboard
-- This script adds more realistic data to make the dashboards more dynamic

-- Insert additional patients (without email column)
INSERT INTO patients (patient_id, first_name, last_name, contact_number, date_of_birth, gender, city, country, blood_group, allergies, user_id, created_at, updated_at) VALUES
(3, 'Emma', 'Wilson', '0987654322', '1985-03-15', 'FEMALE', 'Phnom Penh', 'Cambodia', 'A+', 'Penicillin', 22, NOW(), NOW()),
(4, 'Michael', 'Brown', '0987654323', '1992-07-22', 'MALE', 'Siem Reap', 'Cambodia', 'O-', 'None', 23, NOW(), NOW()),
(5, 'Sarah', 'Davis', '0987654324', '1988-11-08', 'FEMALE', 'Battambang', 'Cambodia', 'B+', 'Shellfish', 24, NOW(), NOW()),
(6, 'David', 'Miller', '0987654325', '1995-05-30', 'MALE', 'Phnom Penh', 'Cambodia', 'AB+', 'Latex', 25, NOW(), NOW()),
(7, 'Lisa', 'Garcia', '0987654326', '1990-09-12', 'FEMALE', 'Kampong Cham', 'Cambodia', 'A-', 'None', 26, NOW(), NOW());

-- Insert corresponding users for the new patients
INSERT INTO users (id, email, first_name, last_name, password, gender, role_id) VALUES
(22, 'emma.wilson@email.com', 'Emma', 'Wilson', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3),
(23, 'michael.brown@email.com', 'Michael', 'Brown', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'MALE', 3),
(24, 'sarah.davis@email.com', 'Sarah', 'Davis', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3),
(25, 'david.miller@email.com', 'David', 'Miller', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'MALE', 3),
(26, 'lisa.garcia@email.com', 'Lisa', 'Garcia', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3);

-- Insert additional doctors
INSERT INTO doctors (id, first_name, last_name, email, password, contact_number, date_of_birth, gender, city, country, specialization, blood_group, user_id, doctor_id, created_at, updated_at) VALUES
(4, 'James', 'Anderson', 'james.anderson@hospital.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654331', '1980-12-03', 'MALE', 'Phnom Penh', 'Cambodia', 'Neurology', 'O+', 27, 4, NOW(), NOW()),
(5, 'Maria', 'Rodriguez', 'maria.rodriguez@hospital.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654332', '1975-08-18', 'FEMALE', 'Phnom Penh', 'Cambodia', 'Pediatrics', 'A+', 28, 5, NOW(), NOW()),
(6, 'Robert', 'Taylor', 'robert.taylor@hospital.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654333', '1982-04-25', 'MALE', 'Siem Reap', 'Cambodia', 'Orthopedics', 'B+', 29, 6, NOW(), NOW());

-- Insert corresponding users for the new doctors
INSERT INTO users (id, email, first_name, last_name, password, gender, role_id) VALUES
(27, 'james.anderson@hospital.com', 'Dr. James', 'Anderson', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'MALE', 2),
(28, 'maria.rodriguez@hospital.com', 'Dr. Maria', 'Rodriguez', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'FEMALE', 2),
(29, 'robert.taylor@hospital.com', 'Dr. Robert', 'Taylor', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'MALE', 2);

-- Insert additional appointments with varied dates and statuses
INSERT INTO appointments (appt_id, patient_id, doctor_id, scheduled_on) VALUES
-- Appointments for Sokha Chann (patient_id: 1, user_id: 11)
(3, 1, 1, '2024-01-20 09:00:00'),
(4, 1, 2, '2024-01-25 14:30:00'),
(5, 1, 3, '2024-01-18 10:15:00'),

-- Appointments for Sreyleak Kim (patient_id: 2, user_id: 12)
(6, 2, 1, '2024-01-22 11:00:00'),
(7, 2, 2, '2024-01-19 15:45:00'),
(8, 2, 3, '2024-01-26 09:30:00'),

-- Appointments for Emma Wilson (patient_id: 3, user_id: 22)
(9, 3, 1, '2024-01-21 13:00:00'),
(10, 3, 2, '2024-01-17 16:20:00'),
(11, 3, 3, '2024-01-28 08:45:00'),

-- Appointments for Michael Brown (patient_id: 4, user_id: 23)
(12, 4, 1, '2024-01-23 12:15:00'),
(13, 4, 2, '2024-01-16 14:00:00'),
(14, 4, 3, '2024-01-29 10:30:00'),

-- Appointments for Sarah Davis (patient_id: 5, user_id: 24)
(15, 5, 1, '2024-01-24 15:30:00'),
(16, 5, 2, '2024-01-15 11:45:00'),
(17, 5, 3, '2024-01-30 09:15:00'),

-- Appointments for David Miller (patient_id: 6, user_id: 25)
(18, 6, 1, '2024-01-25 16:00:00'),
(19, 6, 2, '2024-01-14 13:30:00'),
(20, 6, 3, '2024-01-31 11:00:00'),

-- Appointments for Lisa Garcia (patient_id: 7, user_id: 26)
(21, 7, 1, '2024-01-27 14:45:00'),
(22, 7, 2, '2024-01-26 10:20:00'),
(23, 7, 3, '2024-01-25 15:10:00');

-- Insert some past appointments for historical data
INSERT INTO appointments (appt_id, patient_id, doctor_id, scheduled_on) VALUES
(24, 1, 1, '2023-12-15 10:00:00'),
(25, 1, 2, '2023-12-20 14:00:00'),
(26, 2, 1, '2023-12-10 09:30:00'),
(27, 3, 3, '2023-12-18 11:15:00'),
(28, 4, 1, '2023-12-22 15:45:00');
