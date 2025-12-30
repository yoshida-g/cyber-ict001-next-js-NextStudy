// page.jsx
import db from '@/lib/db';
import StudentList from '@/components/StudentList';
import CourseFilter from '@/components/CourseFilter';

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const course = params.course || '';
  
  const whereClause = course ? 'WHERE s.course = ?' : '';
  
  const query = `
    SELECT 
      s.id, 
      s.name, 
      s.course,
      COUNT(l.id) as like_count
    FROM students s
    LEFT JOIN likes l ON s.id = l.student_id
    ${whereClause}
    GROUP BY s.id, s.name, s.course
  `;
  
  const students = course 
    ? db.prepare(query).all(course)
    : db.prepare(query).all();
  
  return (
    <div>
      <h1>学生一覧（{students.length}名）</h1>
      <CourseFilter />
      <StudentList students={students} />
    </div>
  );
}