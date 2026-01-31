-- WARNING: This script will PERMANENTLY DELETE all your data.
-- Run this in your Supabase SQL Editor.

-- Delete in order of dependencies to satisfy foreign key constraints

-- 1. Delete maintenance records (depends on units and societies)
DELETE FROM maintenance_records;

-- 2. Delete expenses (depends on societies)
DELETE FROM expenses;

-- 3. Delete units (depends on societies)
DELETE FROM units;

-- 4. Delete societies
DELETE FROM societies;

-- Optional: Delete user profiles if you want to clear user data as well
-- DELETE FROM user_profiles;

-- Resetting sequences (optional, depends on your ID types)
-- If you use BigInt identities, you might want to restart them:
-- ALTER SEQUENCE societies_id_seq RESTART WITH 1;
-- ALTER SEQUENCE units_id_seq RESTART WITH 1;
-- ALTER SEQUENCE expenses_id_seq RESTART WITH 1;
-- ALTER SEQUENCE maintenance_records_id_seq RESTART WITH 1;
