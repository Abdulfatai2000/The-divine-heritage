import { NextRequest, NextResponse } from 'next/server';
import { OrderRepository, OrderStatus } from '@/lib/database/repositories';
import { z } from 'zod';

const updateOrderSchema = z.object({
  status: z
    .enum(['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'])
    .optional(),
  statusNote: z.string().optional(),
  trackingNumber: z.string().optional(),
  courierName: z.string().optional(),
  adminNotes: z.string().optional(),
  actor: z.string().optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const order = await OrderRepository.getById(id);

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const validated = updateOrderSchema.parse(body);

    let updatedOrder = await OrderRepository.getById(id);
    if (!updatedOrder) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    // Status transition
    if (validated.status && validated.status !== updatedOrder.orderStatus) {
      updatedOrder = await OrderRepository.updateStatus(
        id,
        validated.status as OrderStatus,
        validated.statusNote || `Status updated to ${validated.status}`,
        validated.actor || 'Administrator'
      );
    }

    // Logistics & Notes
    if (
      validated.trackingNumber !== undefined ||
      validated.courierName !== undefined ||
      validated.adminNotes !== undefined
    ) {
      updatedOrder = await OrderRepository.updateFulfillment(id, {
        trackingNumber: validated.trackingNumber,
        courierName: validated.courierName,
        adminNotes: validated.adminNotes,
      });
    }

    return NextResponse.json({ success: true, order: updatedOrder });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

