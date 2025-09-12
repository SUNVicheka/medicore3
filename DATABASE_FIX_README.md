# Database Sequence Fix for MediCore

## Problem Description

The application was experiencing duplicate key violations when trying to register new users or create appointments:

```
ERROR: duplicate key value violates unique constraint "permission_pkey"
Detail: Key (id)=(3) already exists.

ERROR: duplicate key value violates unique constraint "appointments_pkey"  
Detail: Key (appt_id)=(3) already exists.
```

## Root Cause

The issue was caused by the sample data insertion script (`add_sample_data.sql`) explicitly inserting records with specific IDs (e.g., `appt_id=3`, `patient_id=3`, etc.), but the database sequences were not updated to reflect these manually inserted values. When the application tried to insert new records using auto-generated sequences, it attempted to use IDs that already existed.

## Solution Files

### 1. `database_fix_solution.sql` (IMMEDIATE FIX)
**Use this file to fix the current issue immediately.**

This script:
- Resets all database sequences to start from the next available ID
- Prevents future duplicate key violations
- Includes verification steps to confirm the fix

**How to use:**
```sql
-- Run this script in your PostgreSQL database
\i database_fix_solution.sql
```

### 2. `fix_all_sequences.sql` (COMPREHENSIVE FIX)
**Use this for detailed sequence management.**

This script provides:
- Detailed reporting of current sequence states
- Individual sequence fixes for each table
- Comprehensive verification

### 3. `add_sample_data_fixed.sql` (PREVENTION)
**Use this for future sample data insertion.**

This script:
- Inserts sample data WITHOUT explicit ID values
- Lets the database sequences handle ID generation automatically
- Prevents the issue from occurring again

## Tables Affected

The following tables had sequence issues:
- `permission` (id column)
- `appointments` (appt_id column)  
- `patients` (patient_id column)
- `doctors` (id column)
- `users` (id column)
- `roles` (id column)

## How to Apply the Fix

### Option 1: Quick Fix (Recommended)
```bash
# Connect to your PostgreSQL database
psql -U your_username -d your_database_name

# Run the immediate fix
\i database_fix_solution.sql
```

### Option 2: Detailed Fix
```bash
# Run the comprehensive fix
\i fix_all_sequences.sql
```

### Option 3: Fresh Start (if you want to clear sample data)
```bash
# 1. Clear existing sample data
DELETE FROM appointments WHERE appt_id >= 3;
DELETE FROM patients WHERE patient_id >= 3;
DELETE FROM users WHERE id >= 22;

# 2. Run the sequence fix
\i database_fix_solution.sql

# 3. Re-insert sample data using the fixed version
\i add_sample_data_fixed.sql
```

## Verification

After running the fix, you can verify it worked by:

1. **Check sequences are reset:**
```sql
SELECT currval(pg_get_serial_sequence('permission', 'id'));
SELECT currval(pg_get_serial_sequence('appointments', 'appt_id'));
```

2. **Test registration:**
Try registering a new patient or doctor through your application.

3. **Test appointment creation:**
Try creating a new appointment through your application.

## Prevention

To prevent this issue in the future:

1. **Never insert explicit ID values** in sample data scripts
2. **Always let database sequences handle ID generation**
3. **Run sequence fixes after any manual data insertion**

## Files Created

- `database_fix_solution.sql` - Immediate fix for current issue
- `fix_all_sequences.sql` - Comprehensive sequence management
- `add_sample_data_fixed.sql` - Fixed sample data without explicit IDs
- `DATABASE_FIX_README.md` - This documentation

## Support

If you continue to experience issues after running these fixes, check:

1. Database connection and permissions
2. Application logs for specific error messages
3. Ensure all sequences are properly reset using the verification queries
