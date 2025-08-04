import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { generateToken, protectRoute, isAdmin } from '@/lib/auth';

// GET /api/users - Get all users (admin/founder only)
export async function GET(req: NextRequest) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    if (!isAdmin(user)) {
      return NextResponse.json(
        { message: 'Not authorized as admin or founder' },
        { status: 403 }
      );
    }

    await connectDB();

    // Filter by company if specified
    let filter: any = {};
    const { searchParams } = new URL(req.url);
    const company = searchParams.get('company');
    
    if (company && ['Techcurators', 'Transcurators'].includes(company)) {
      filter.company = company;
    }

    const users = await User.find(filter).select('-password');
    
    return NextResponse.json(users);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
}

// POST /api/users - Register a new user
export async function POST(req: NextRequest) {
  try {
    const { name, email, password, company, role } = await req.json();

    await connectDB();

    // Check if user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return NextResponse.json(
        { message: 'User already exists' },
        { status: 400 }
      );
    }

    // Validate company
    if (!['Techcurators', 'Transcurators'].includes(company)) {
      return NextResponse.json(
        { message: 'Company must be either Techcurators or Transcurators' },
        { status: 400 }
      );
    }

    // Check if this is the first user registration
    const userCount = await User.countDocuments();
    
    // If it's not the first user and trying to create admin/founder
    if (userCount > 0 && (role === 'admin' || role === 'founder')) {
      return NextResponse.json(
        { message: 'Only admins or founders can create admin or founder accounts' },
        { status: 403 }
      );
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      company,
      role: role || 'salesperson'
    });

    return NextResponse.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      company: user.company,
      role: user.role,
      token: generateToken(user._id)
    }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
} 