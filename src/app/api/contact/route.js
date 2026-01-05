import { NextResponse } from 'next/server';
import { contactStore } from '../../data/contactStore';

export async function GET() {
  return NextResponse.json(contactStore);
}

export async function POST(req) {
  const body = await req.json();
  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'All fields are required' },
      { status: 400 }
    );
  }

  const contact = {
    id: Date.now(),
    name,
    email,
    message,
  };

  contactStore.push(contact);

  return NextResponse.json(
    { success: true, contact },
    { status: 201 }
  );
}