-- Seed subjects
INSERT INTO subjects (code, name, level) VALUES
('0510', 'English as a Second Language', 'IGCSE'),
('0876', 'English', 'LOWER_SECONDARY');

-- Seed exam types for 0510
INSERT INTO exam_types (name, subject_id, component, weight)
SELECT 'Listening', id, 'Listening', 25.00 FROM subjects WHERE code = '0510';

INSERT INTO exam_types (name, subject_id, component, weight)
SELECT 'Reading & Use of English', id, 'Reading', 50.00 FROM subjects WHERE code = '0510';

INSERT INTO exam_types (name, subject_id, component, weight)
SELECT 'Writing', id, 'Writing', 25.00 FROM subjects WHERE code = '0510';

-- Seed exam types for 0876
INSERT INTO exam_types (name, subject_id, component, weight)
SELECT 'Stage 7 Assessment', id, 'Reading', 33.33 FROM subjects WHERE code = '0876';

INSERT INTO exam_types (name, subject_id, component, weight)
SELECT 'Stage 8 Assessment', id, 'Writing', 33.33 FROM subjects WHERE code = '0876';

INSERT INTO exam_types (name, subject_id, component, weight)
SELECT 'Stage 9 Assessment', id, 'Speaking & Listening', 33.34 FROM subjects WHERE code = '0876';
