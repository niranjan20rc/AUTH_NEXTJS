import connectDB from '@/lib/connectDB';
import User from '@/lib/User';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    await connectDB();

    const { name, pass } = await req.json();

    if (!name || !pass) {
      return NextResponse.json({ error: 'Name and pass are required' }, { status: 400 });
    }

    const existingUser = await User.findOne({ name });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const user = new User({ name, pass });
    await user.save();

    return NextResponse.json({ message: 'Signup successful' });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
