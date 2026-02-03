import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PATCH - Update enquiry status
export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { status } = body;

        if (!status || !['new', 'read', 'archived'].includes(status)) {
            return NextResponse.json(
                { success: false, error: 'Invalid status' },
                { status: 400 }
            );
        }

        const enquiry = await prisma.contactEnquiry.update({
            where: { id },
            data: { status },
        });

        return NextResponse.json({ success: true, data: enquiry });
    } catch (error) {
        console.error('Error updating enquiry:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update enquiry' },
            { status: 500 }
        );
    }
}

// DELETE - Remove enquiry by ID
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Soft delete
        const enquiry = await prisma.contactEnquiry.update({
            where: { id },
            data: {
                deletedAt: new Date(),
            },
        });

        return NextResponse.json({ success: true, data: enquiry });
    } catch (error) {
        console.error('Error deleting enquiry:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to delete enquiry' },
            { status: 500 }
        );
    }
}
