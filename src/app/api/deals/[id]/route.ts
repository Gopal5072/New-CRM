import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Deal from '@/models/Deal';
import { protectRoute, sameCompany } from '@/lib/auth';

// GET /api/deals/[id] - Get single deal
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    await connectDB();

    const deal = await Deal.findById(params.id).populate({
      path: 'user',
      select: 'name email company'
    });

    if (!deal) {
      return NextResponse.json(
        { message: 'Deal not found' },
        { status: 404 }
      );
    }

    // Make sure user has access to the deal
    if (!sameCompany(user, deal.company)) {
      return NextResponse.json(
        { message: 'Not authorized to access deals from another company' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      data: deal
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
}

// PUT /api/deals/[id] - Update deal
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    const dealData = await req.json();

    await connectDB();

    let deal = await Deal.findById(params.id);

    if (!deal) {
      return NextResponse.json(
        { message: 'Deal not found' },
        { status: 404 }
      );
    }

    // Make sure user has access to update the deal
    if (user.role === 'salesperson') {
      // Salespeople can only update their own deals from their company
      if (deal.user.toString() !== user._id || deal.company !== user.company) {
        return NextResponse.json(
          { message: 'Not authorized to update this deal' },
          { status: 403 }
        );
      }
      
      // Salespeople cannot change the company
      if (dealData.company && dealData.company !== deal.company) {
        return NextResponse.json(
          { message: 'Not authorized to change deal company' },
          { status: 403 }
        );
      }
    } else if (user.role === 'admin' && deal.company !== user.company) {
      // Admins can only update deals from their company
      return NextResponse.json(
        { message: 'Not authorized to update deals from another company' },
        { status: 403 }
      );
    }

    // Update deal
    deal = await Deal.findByIdAndUpdate(params.id, dealData, {
      new: true,
      runValidators: true
    });

    return NextResponse.json({
      success: true,
      data: deal
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
}

// DELETE /api/deals/[id] - Delete deal
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await protectRoute(req);
    
    if (user instanceof NextResponse) {
      return user;
    }

    await connectDB();

    const deal = await Deal.findById(params.id);

    if (!deal) {
      return NextResponse.json(
        { message: 'Deal not found' },
        { status: 404 }
      );
    }

    // Make sure user has access to delete the deal
    if (user.role === 'salesperson') {
      // Salespeople can only delete their own deals from their company
      if (deal.user.toString() !== user._id || deal.company !== user.company) {
        return NextResponse.json(
          { message: 'Not authorized to delete this deal' },
          { status: 403 }
        );
      }
    } else if (user.role === 'admin' && deal.company !== user.company) {
      // Admins can only delete deals from their company
      return NextResponse.json(
        { message: 'Not authorized to delete deals from another company' },
        { status: 403 }
      );
    }

    await deal.deleteOne();

    return NextResponse.json({
      success: true,
      data: {}
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Server Error' },
      { status: 500 }
    );
  }
} 