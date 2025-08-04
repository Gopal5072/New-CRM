import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { protectRoute, generateToken, isAdmin } from '@/lib/auth';

// GET /api/users/profile - Get user profile
export async function GET(req: NextRequest) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    await connectDB();

    const userProfile = await User.findById(user._id);

    if (!userProfile) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      _id: userProfile._id,
      name: userProfile.name,
      email: userProfile.email,
      company: userProfile.company,
      role: userProfile.role
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
}

// PUT /api/users/profile - Update user profile
export async function PUT(req: NextRequest) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    const { name, email, password, company, role } = await req.json();

    await connectDB();

    const userProfile = await User.findById(user._id);

    if (!userProfile) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    // Don't allow changing company or role unless admin/founder
    if ((company || role) && !isAdmin(user)) {
      return NextResponse.json(
        { message: 'Not authorized to change company or role' },
        { status: 403 }
      );
    }

    // Update fields
    userProfile.name = name || userProfile.name;
    userProfile.email = email || userProfile.email;
    
    if (password) {
      userProfile.password = password;
    }
    
    if (company && ['Techcurators', 'Transcurators'].includes(company)) {
      userProfile.company = company;
    }
    
    if (role && ['salesperson', 'admin', 'founder'].includes(role)) {
      userProfile.role = role;
    }

    const updatedUser = await userProfile.save();

    return NextResponse.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      company: updatedUser.company,
      role: updatedUser.role,
      token: generateToken(updatedUser._id)
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
} 