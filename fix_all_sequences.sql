-- Comprehensive Database Sequence Fix for MediCore
-- This script fixes all sequence issues caused by manual ID insertions in sample data
-- Run this script after inserting sample data to prevent duplicate key violations

-- =============================================
-- FIX PERMISSION TABLE SEQUENCE
-- =============================================
-- Check current max ID in permission table
SELECT 'Permission table - Current max ID: ' || COALESCE(MAX(id), 0) as info FROM permission;

-- Reset permission sequence to start from next available ID
SELECT setval(pg_get_serial_sequence('permission', 'id'), 
              COALESCE((SELECT MAX(id) FROM permission), 0) + 1);

-- Verify permission sequence is reset
SELECT 'Permission sequence reset to: ' || currval(pg_get_serial_sequence('permission', 'id')) as info;

-- =============================================
-- FIX APPOINTMENTS TABLE SEQUENCE
-- =============================================
-- Check current max ID in appointments table
SELECT 'Appointments table - Current max ID: ' || COALESCE(MAX(appt_id), 0) as info FROM appointments;

-- Reset appointments sequence to start from next available ID
SELECT setval(pg_get_serial_sequence('appointments', 'appt_id'), 
              COALESCE((SELECT MAX(appt_id) FROM appointments), 0) + 1);

-- Verify appointments sequence is reset
SELECT 'Appointments sequence reset to: ' || currval(pg_get_serial_sequence('appointments', 'appt_id')) as info;

-- =============================================
-- FIX PATIENTS TABLE SEQUENCE
-- =============================================
-- Check current max ID in patients table
SELECT 'Patients table - Current max ID: ' || COALESCE(MAX(patient_id), 0) as info FROM patients;

-- Reset patients sequence to start from next available ID
SELECT setval(pg_get_serial_sequence('patients', 'patient_id'), 
              COALESCE((SELECT MAX(patient_id) FROM patients), 0) + 1);

-- Verify patients sequence is reset
SELECT 'Patients sequence reset to: ' || currval(pg_get_serial_sequence('patients', 'patient_id')) as info;

-- =============================================
-- FIX DOCTORS TABLE SEQUENCE
-- =============================================
-- Check current max ID in doctors table
SELECT 'Doctors table - Current max ID: ' || COALESCE(MAX(id), 0) as info FROM doctors;

-- Reset doctors sequence to start from next available ID
SELECT setval(pg_get_serial_sequence('doctors', 'id'), 
              COALESCE((SELECT MAX(id) FROM doctors), 0) + 1);

-- Verify doctors sequence is reset
SELECT 'Doctors sequence reset to: ' || currval(pg_get_serial_sequence('doctors', 'id')) as info;

-- =============================================
-- FIX USERS TABLE SEQUENCE
-- =============================================
-- Check current max ID in users table
SELECT 'Users table - Current max ID: ' || COALESCE(MAX(id), 0) as info FROM users;

-- Reset users sequence to start from next available ID
SELECT setval(pg_get_serial_sequence('users', 'id'), 
              COALESCE((SELECT MAX(id) FROM users), 0) + 1);

-- Verify users sequence is reset
SELECT 'Users sequence reset to: ' || currval(pg_get_serial_sequence('users', 'id')) as info;

-- =============================================
-- FIX ROLES TABLE SEQUENCE
-- =============================================
-- Check current max ID in roles table
SELECT 'Roles table - Current max ID: ' || COALESCE(MAX(id), 0) as info FROM roles;

-- Reset roles sequence to start from next available ID
SELECT setval(pg_get_serial_sequence('roles', 'id'), 
              COALESCE((SELECT MAX(id) FROM roles), 0) + 1);

-- Verify roles sequence is reset
SELECT 'Roles sequence reset to: ' || currval(pg_get_serial_sequence('roles', 'id')) as info;

-- =============================================
-- SUMMARY REPORT
-- =============================================
SELECT '=== SEQUENCE FIX SUMMARY ===' as summary;
SELECT 'All sequences have been reset to prevent duplicate key violations.' as message;
SELECT 'You can now safely insert new records without ID conflicts.' as note;
