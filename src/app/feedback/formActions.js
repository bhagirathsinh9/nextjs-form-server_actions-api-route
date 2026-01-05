'use server';

import { revalidatePath } from 'next/cache';
import { feedbacks } from '../data/feedbackStore';

export async function submitFeedback(formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // ✅ Validation
  if (!name || !email || !message) {
    throw new Error('All fields are required');
  }

  feedbacks.push({
    id: Date.now(),
    name,
    email,
    message,
  });

  
  revalidatePath('/feedback');
}
