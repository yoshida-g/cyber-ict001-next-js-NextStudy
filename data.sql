CREATE TABLE students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  course TEXT NOT NULL
);

INSERT INTO students (name, course) VALUES
  ('佐藤', 'Java'),
  ('鈴木', 'Python'),
  ('高橋', 'Network');

CREATE TABLE likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id)
);

-- 初期データ（オプション）
INSERT INTO likes (student_id) VALUES (1), (1), (2);