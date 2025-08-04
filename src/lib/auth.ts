import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';
import User from '@/models/User';
import connectDB from './db';

export interface JWTPayload {
  id: string;
  iat: number;
  exp: number;
}

// Generate JWT token
export function generateToken(id: string): string {
  return jwt.sign({ id }, process.env.JWT_SECRET!, {
    expiresIn: '30d'
  });
}

// Verify JWT token
export function verifyToken(token: string): JWTPayload {
  return jwt.verify(token, process.env.JWT_SECRET!) as JWTPayload;
}

// Get user from token
export async function getUserFromToken(token: string) {
  try {
    const decoded = verifyToken(token);
    await connectDB();
    
    const user = await User.findById(decoded.id).select('-password');
    return user;
  } catch (error) {
    return null;
  }
}

// Middleware to protect API routes
export async function protectRoute(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { message: 'Not authorized, no token' },
        { status: 401 }
      );
    }

    const user = await getUserFromToken(token);
    
    if (!user) {
      return NextResponse.json(
        { message: 'Not authorized, token failed' },
        { status: 401 }
      );
    }

    return user;
  } catch (error) {
    return NextResponse.json(
      { message: 'Not authorized, token failed' },
      { status: 401 }
    );
  }
}

// Check if user is admin or founder
export function isAdmin(user: any): boolean {
  return user && (user.role === 'admin' || user.role === 'founder');
}

// Check if user belongs to the same company
export function sameCompany(user: any, company: string): boolean {
  if (isAdmin(user)) {
    return true;
  }
  return user.company === company;
} 