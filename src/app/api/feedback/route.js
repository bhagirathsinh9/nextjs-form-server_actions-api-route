import { NextResponse } from 'next/server';
import { feedbacks } from '../../data/feedbackStore';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: feedbacks,
  });
}