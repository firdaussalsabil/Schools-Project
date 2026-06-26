-- Seed default users (run di Supabase SQL Editor)
-- Password: test123456 (sama untuk semua)

-- Ekstensi pgcrypto untuk hashing password
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Insert admin
INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, confirmation_sent_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
SELECT
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-000000000001',
  'authenticated',
  'authenticated',
  'admin@school.com',
  crypt('test123456', gen_salt('bf')),
  now(), now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Admin","role":"ADMIN"}',
  now(), now()
WHERE NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@school.com');

-- Insert teacher
INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, confirmation_sent_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
SELECT
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-000000000002',
  'authenticated',
  'authenticated',
  'teacher@school.com',
  crypt('test123456', gen_salt('bf')),
  now(), now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Teacher","role":"TEACHER"}',
  now(), now()
WHERE NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'teacher@school.com');

-- Insert student
INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, confirmation_sent_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
SELECT
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-000000000003',
  'authenticated',
  'authenticated',
  'student@school.com',
  crypt('test123456', gen_salt('bf')),
  now(), now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Student","role":"STUDENT"}',
  now(), now()
WHERE NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'student@school.com');

-- Insert profiles (skip if sudah ada)
INSERT INTO public.profiles (id, email, full_name, role)
SELECT '00000000-0000-0000-0000-000000000001', 'admin@school.com', 'Admin', 'ADMIN'
WHERE NOT EXISTS (SELECT 1 FROM public.profiles WHERE email = 'admin@school.com');

INSERT INTO public.profiles (id, email, full_name, role)
SELECT '00000000-0000-0000-0000-000000000002', 'teacher@school.com', 'Teacher', 'TEACHER'
WHERE NOT EXISTS (SELECT 1 FROM public.profiles WHERE email = 'teacher@school.com');

INSERT INTO public.profiles (id, email, full_name, role)
SELECT '00000000-0000-0000-0000-000000000003', 'student@school.com', 'Student', 'STUDENT'
WHERE NOT EXISTS (SELECT 1 FROM public.profiles WHERE email = 'student@school.com');
