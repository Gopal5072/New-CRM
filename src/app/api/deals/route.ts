import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Deal from '@/models/Deal';
import { protectRoute, isAdmin } from '@/lib/auth';

// GET /api/deals - Get all deals
export async function GET(req: NextRequest) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '25');
    const company = searchParams.get('company');
    const stage = searchParams.get('stage');
    const sort = searchParams.get('sort') || '-createdAt';

    // Build query
    let query: any = {};

    // Apply company filter based on user role
    if (user.role === 'salesperson') {
      query.company = user.company;
    } else if (company && ['Techcurators', 'Transcurators'].includes(company)) {
      query.company = company;
    }

    if (stage) {
      query.stage = stage;
    }

    // Calculate pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Deal.countDocuments(query);

    // Execute query with pagination
    const deals = await Deal.find(query)
      .populate({
        path: 'user',
        select: 'name email company'
      })
      .sort(sort)
      .skip(startIndex)
      .limit(limit);

    // Pagination result
    const pagination: any = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    return NextResponse.json({
      success: true,
      count: deals.length,
      pagination,
      data: deals
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
}

// POST /api/deals - Create a new deal
export async function POST(req: NextRequest) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    const dealData = await req.json();

    await connectDB();

    // Add user to deal data
    dealData.user = user._id;
    
    // Ensure company matches user's company for salespeople
    if (user.role === 'salesperson') {
      dealData.company = user.company;
    } else if (!dealData.company) {
      // Default to user's company if not specified
      dealData.company = user.company;
    }
    
    // Validate company
    if (!['Techcurators', 'Transcurators'].includes(dealData.company)) {
      return NextResponse.json(
        { message: 'Company must be either Techcurators or Transcurators' },
        { status: 400 }
      );
    }

    const deal = await Deal.create(dealData);

    return NextResponse.json({
      success: true,
      data: deal
    }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
} 