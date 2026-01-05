'use server'

import { revalidatePath } from "next/cache";

export const submitContact = async (formData) => {
  const name = formData.get("name");
  const email = formData.get("email");
  const address = formData.get("address");


   if (!name || !email || !address) {
    throw new Error('All fields are required');
  }

   const res = await fetch('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, address }),
  });

  if (!res.ok) {
    throw new Error('Failed to submit Contact deatails');
  }

    // ✅ Revalidate feedback page (SSR refresh)
    revalidatePath('/contact');
};
