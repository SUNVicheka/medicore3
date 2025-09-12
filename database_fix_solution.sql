-- =============================================
-- MEDICORE DATABASE FIX SOLUTION
-- =============================================
-- This script provides a complete solution for the duplicate key violations
-- Run this script to fix all sequence issues immediately

-- Step 1: Clear existing problematic data (optional - uncomment if needed)
-- WARNING: This will delete all sample data. Only use if you want to start fresh.
-- DELETE FROM appointments WHERE appt_id >= 3;
-- DELETE FROM patients WHERE patient_id >= 3;
-- DELETE FROM users WHERE id >= 22;

-- Step 2: Fix all sequences to prevent future conflicts
-- =============================================

-- Fix PERMISSION table sequence
SELECT setval(pg_get_serial_sequence('permission', 'id'), 
              COALESCE((SELECT MAX(id) FROM permission), 0) + 1);

-- Fix APPOINTMENTS table sequence  
SELECT setval(pg_get_serial_sequence('appointments', 'appt_id'), 
              COALESCE((SELECT MAX(appt_id) FROM appointments), 0) + 1);

-- Fix PATIENTS table sequence
SELECT setval(pg_get_serial_sequence('patients', 'patient_id'), 
              COALESCE((SELECT MAX(patient_id) FROM patients), 0) + 1);

-- Fix DOCTORS table sequence
SELECT setval(pg_get_serial_sequence('doctors', 'id'), 
              COALESCE((SELECT MAX(id) FROM doctors), 0) + 1);

-- Fix USERS table sequence
SELECT setval(pg_get_serial_sequence('users', 'id'), 
              COALESCE((SELECT MAX(id) FROM users), 0) + 1);

-- Fix ROLES table sequence
SELECT setval(pg_get_serial_sequence('roles', 'id'), 
              COALESCE((SELECT MAX(id) FROM roles), 0) + 1);

-- Step 3: Verify all sequences are properly set
-- =============================================
SELECT '=== SEQUENCE VERIFICATION ===' as status;

SELECT 'Permission sequence: ' || currval(pg_get_serial_sequence('permission', 'id')) as permission_seq;
SELECT 'Appointments sequence: ' || currval(pg_get_serial_sequence('appointments', 'appt_id')) as appointments_seq;
SELECT 'Patients sequence: ' || currval(pg_get_serial_sequence('patients', 'patient_id')) as patients_seq;
SELECT 'Doctors sequence: ' || currval(pg_get_serial_sequence('doctors', 'id')) as doctors_seq;
SELECT 'Users sequence: ' || currval(pg_get_serial_sequence('users', 'id')) as users_seq;
SELECT 'Roles sequence: ' || currval(pg_get_serial_sequence('roles', 'id')) as roles_seq;

-- Step 4: Test insert to verify fix (optional)
-- =============================================
-- Uncomment the following lines to test that the sequences work properly:

-- Test permission insert
-- INSERT INTO permission (name) VALUES ('TEST_PERMISSION') RETURNING id;

-- Test appointment insert (you'll need valid patient_id and doctor_id)
-- INSERT INTO appointments (patient_id, doctor_id, scheduled_on) 
-- VALUES (1, 1, NOW()) RETURNING appt_id;

-- Clean up test data
-- DELETE FROM permission WHERE name = 'TEST_PERMISSION';
-- DELETE FROM appointments WHERE patient_id = 1 AND doctor_id = 1 AND scheduled_on > NOW() - INTERVAL '1 minute';

SELECT '=== FIX COMPLETE ===' as status;
SELECT 'All sequences have been reset. You can now safely register new users and create appointments.' as message;
