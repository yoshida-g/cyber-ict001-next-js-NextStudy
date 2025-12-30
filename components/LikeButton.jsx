// components/LikeButton.jsx
'use client'
import { addLike } from '@/app/actions/likeActions';
import { useOptimistic } from 'react';

export default function LikeButton({ studentId, initialCount }) {
  const [optimisticCount, setOptimisticCount] = useOptimistic(initialCount);
  
  async function handleClick() {
    setOptimisticCount(optimisticCount + 1);
    await addLike(studentId);
  }
  
  return (
    <button onClick={handleClick}>
      ❤️ {optimisticCount}
    </button>
  );
}