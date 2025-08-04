import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { generateToken } from '@/lib/auth';

// POST /api/users/login - Login user
export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    await connectDB();

    // Check for user email
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      company: user.company,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
} 