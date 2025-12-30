// app/actions/likeActions.js
'use server'
import db from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function addLike(studentId) {
  db.prepare('INSERT INTO likes (student_id) VALUES (?)').run(studentId);
  revalidatePath('/');
}