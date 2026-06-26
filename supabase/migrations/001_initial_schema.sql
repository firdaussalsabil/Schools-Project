-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT CHECK (role IN ('TEACHER', 'STUDENT', 'ADMIN')) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create academic_years table
CREATE TABLE academic_years (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT false
);

-- Create classes table
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  academic_year_id UUID REFERENCES academic_years(id),
  curriculum_code TEXT NOT NULL,
  curriculum_level TEXT CHECK (curriculum_level IN ('LOWER_SECONDARY', 'IGCSE'))
);

-- Create subjects table
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  level TEXT CHECK (level IN ('LOWER_SECONDARY', 'IGCSE'))
);

-- Create materials table
CREATE TABLE materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  type TEXT CHECK (type IN ('SYLLABUS', 'LESSON_PLAN', 'WORKSHEET', 'DIGITAL_BOOK')),
  file_url TEXT NOT NULL,
  subject_id UUID REFERENCES subjects(id),
  class_id UUID REFERENCES classes(id),
  week_number INT,
  term TEXT,
  uploaded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create exam_types table
CREATE TABLE exam_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  subject_id UUID REFERENCES subjects(id),
  component TEXT,
  weight DECIMAL(5,2)
);

-- Create grades table
CREATE TABLE grades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES profiles(id),
  exam_type_id UUID REFERENCES exam_types(id),
  score DECIMAL(5,2),
  max_score DECIMAL(5,2),
  grade_letter TEXT,
  feedback TEXT,
  academic_year_id UUID REFERENCES academic_years(id),
  class_id UUID REFERENCES classes(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create class_enrollments table
CREATE TABLE class_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES classes(id),
  student_id UUID REFERENCES profiles(id),
  teacher_id UUID REFERENCES profiles(id),
  UNIQUE(class_id, student_id)
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_enrollments ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

CREATE POLICY "Admin can manage all profiles"
ON profiles FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'ADMIN'
  )
);

-- Materials policies
CREATE POLICY "Teachers can manage materials"
ON materials FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM class_enrollments
    WHERE class_enrollments.class_id = materials.class_id
    AND class_enrollments.teacher_id = auth.uid()
  )
);

CREATE POLICY "Students can view assigned materials"
ON materials FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM class_enrollments
    WHERE class_enrollments.class_id = materials.class_id
    AND class_enrollments.student_id = auth.uid()
  )
);

-- Grades policies
CREATE POLICY "Teachers can manage grades"
ON grades FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM class_enrollments
    WHERE class_enrollments.class_id = grades.class_id
    AND class_enrollments.teacher_id = auth.uid()
  )
);

CREATE POLICY "Students can view own grades"
ON grades FOR SELECT
USING (student_id = auth.uid());

-- Academic years policies
CREATE POLICY "Everyone can view academic years"
ON academic_years FOR SELECT
USING (true);

-- Classes policies
CREATE POLICY "Everyone can view classes"
ON classes FOR SELECT
USING (true);

-- Subjects policies
CREATE POLICY "Everyone can view subjects"
ON subjects FOR SELECT
USING (true);

-- Exam types policies
CREATE POLICY "Everyone can view exam types"
ON exam_types FOR SELECT
USING (true);

-- Class enrollments policies
CREATE POLICY "Teacher can view own enrollments"
ON class_enrollments FOR SELECT
USING (teacher_id = auth.uid());

CREATE POLICY "Student can view own enrollments"
ON class_enrollments FOR SELECT
USING (student_id = auth.uid());
