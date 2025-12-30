// components/CourseFilter.jsx
'use client'
import { useRouter, useSearchParams } from 'next/navigation';

export default function CourseFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCourse = searchParams.get('course') || '';
  
  function handleChange(e) {
    const course = e.target.value;
    if (course) {
      router.push(`/?course=${course}`);
    } else {
      router.push('/');
    }
  }
  
  return (
    <select value={currentCourse} onChange={handleChange}>
      <option value="">全て</option>
      <option value="Java">Java</option>
      <option value="Python">Python</option>
      <option value="Network">Network</option>
    </select>
  );
}