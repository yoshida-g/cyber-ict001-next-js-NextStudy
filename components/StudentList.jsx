// components/StudentList.jsx
import LikeButton from './LikeButton';

export default function StudentList({ students }) {
  return (
    <ul>
      {students.map(s => (
        <li key={s.id}>
          {s.name} ({s.course})
          <LikeButton studentId={s.id} initialCount={s.like_count} />
        </li>
      ))}
    </ul>
  );
}