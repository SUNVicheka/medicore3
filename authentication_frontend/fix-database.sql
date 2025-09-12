-- Fix Database Script for MediCore Authentication
-- This script will ensure the database has the correct data with proper BCrypt hashed passwords

-- First, let's clear all existing data to start fresh
DELETE FROM appointments;
DELETE FROM patients;
DELETE FROM doctors;
DELETE FROM users;
DELETE FROM roles_permissions;
DELETE FROM permission;
DELETE FROM roles;

-- Reset sequences
ALTER SEQUENCE users_id_seq RESTART WITH 1;
ALTER SEQUENCE patients_patient_id_seq RESTART WITH 1;
ALTER SEQUENCE doctors_id_seq RESTART WITH 1;
ALTER SEQUENCE appointments_appt_id_seq RESTART WITH 1;

-- Insert roles
INSERT INTO roles (id, name) VALUES 
(1, 'ADMIN'),
(2, 'DOCTOR'),
(3, 'PATIENT'),
(4, 'RECEPTIONIST');

-- Insert permissions
INSERT INTO permission (id, name) VALUES 
(1, 'READ_PATIENT'),
(2, 'WRITE_PATIENT'),
(3, 'READ_DOCTOR'),
(4, 'WRITE_DOCTOR'),
(5, 'READ_APPOINTMENT'),
(6, 'WRITE_APPOINTMENT'),
(7, 'ADMIN_ACCESS');

-- Insert roles_permissions mappings
INSERT INTO roles_permissions (role_id, permissions_id) VALUES 
-- ADMIN has all permissions
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 7),
-- DOCTOR can read/write patients and appointments
(2, 1), (2, 2), (2, 5), (2, 6),
-- PATIENT can read their own data and appointments
(3, 1), (3, 5),
-- RECEPTIONIST can read/write patients and appointments
(4, 1), (4, 2), (4, 5), (4, 6);

-- Insert users with BCrypt hashed passwords
-- These are the correct BCrypt hashes for the passwords
INSERT INTO users (id, email, first_name, last_name, password, gender, role_id) VALUES
-- Admin user (password: admin123)
(1, 'admin@hospital.com', 'System', 'Administrator', '$2b$10$A/8BRqNimhtOKoF.ONjOoeszSkrSh9x/5Lx13V6Mk8kFfLzXlV4Du', 'MALE', 1),

-- Doctors (password: doctor123)
(2, 'sophia.chen@example.com', 'Sophia', 'Chen', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'FEMALE', 2),
(3, 'dara.sok@example.com', 'Dara', 'Sok', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'MALE', 2),
(4, 'vichea.meas@example.com', 'Vichea', 'Meas', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', 'MALE', 2),

-- Patients (password: patient123)
(11, 'sokha.chann95@gmail.com', 'Sokha', 'Chann', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'MALE', 3),
(12, 'sreyleak.kim88@gmail.com', 'Sreyleak', 'Kim', '$2b$10$XAzC8wtYL0HHaHl5ShawrOUfYohToc/CsGVZZx5p7yhQ9dt6Rl3zq', 'FEMALE', 3),

-- Receptionist (password: reception123)
(21, 'receptionist@hospital.com', 'Reception', 'Staff', '$2b$10$e7BxI/mir4Q5Py7tmiLs9OmAiN2DA2ukd6D5SbRgw8/BvxbhPCZNe', 'FEMALE', 4);

-- Insert doctors data
INSERT INTO doctors (id, first_name, last_name, email, password, contact_number, date_of_birth, gender, city, country, specialization, blood_group, user_id, doctor_id, created_at, updated_at) VALUES
(1, 'Sophia', 'Chen', 'sophia.chen@example.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0987654321', '1990-04-21', 'FEMALE', 'Phnom Penh', 'Cambodia', 'Cardiology', 'B+', 2, 1, NOW(), NOW()),
(2, 'Dara', 'Sok', 'dara.sok@example.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0912345678', '1985-02-15', 'MALE', 'Siem Reap', 'Cambodia', 'Neurology', 'A+', 3, 2, NOW(), NOW()),
(3, 'Vichea', 'Meas', 'vichea.meas@example.com', '$2b$10$pDufol0G5iYj881bIAXAKOoRAnTnAB41Qs5pV0U7tEFu83Y62CQIW', '0923456789', '1992-08-12', 'MALE', 'Battambang', 'Cambodia', 'Orthopedics', 'O+', 4, 3, NOW(), NOW());

-- Insert patients data
INSERT INTO patients (patient_id, first_name, last_name, contact_number, date_of_birth, gender, city, country, blood_group, allergies, status, user_id, created_at, updated_at) VALUES
(1, 'Sokha', 'Chann', '0972001111', '1995-04-21', 'MALE', 'Phnom Penh', 'Cambodia', 'O+', 'Peanuts, Penicillin', 'NEW', 11, NOW(), NOW()),
(2, 'Sreyleak', 'Kim', '0972002222', '1988-07-19', 'FEMALE', 'Battambang', 'Cambodia', 'A+', 'Seafood', 'NEW', 12, NOW(), NOW());

-- Insert sample appointments
INSERT INTO appointments (appt_id, scheduled_on, doctor_id, patient_id) VALUES
(1, '2025-07-28T09:00:00', 1, 1),
(2, '2025-07-28T09:30:00', 2, 2);

-- Verify the data
SELECT 'Users:' as table_name, id, email, first_name, last_name, role_id FROM users
UNION ALL
SELECT 'Roles:', id, name, null, null, null FROM roles
UNION ALL
SELECT 'Permissions:', id, name, null, null, null FROM permission;
