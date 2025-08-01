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

    const user = await User.findOne({ name });
    if (!user || user.pass !== pass) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    return NextResponse.json({ message: 'Login successful' });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
