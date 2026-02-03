import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// GET - Fetch all contact enquiries
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');

        const enquiries = await prisma.contactEnquiry.findMany({
            where: {
                deletedAt: null,
                ...(status && { status }),
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json({ success: true, data: enquiries });
    } catch (error) {
        console.error('Error fetching contact enquiries:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch contact enquiries' },
            { status: 500 }
        );
    }
}

// POST - Create new contact enquiry
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        console.log('Received contact enquiry:', body);
        const { firstName, lastName, email, message } = body;

        if (!firstName || !lastName || !email || !message) {
            console.warn('Missing required fields:', { firstName, lastName, email, message: !!message });
            return NextResponse.json(
                { success: false, error: 'All fields are required' },
                { status: 400 }
            );
        }

        const enquiry = await prisma.contactEnquiry.create({
            data: {
                firstName,
                lastName,
                email,
                message,
                status: 'new',
            },
        });

        return NextResponse.json({ success: true, data: enquiry }, { status: 201 });
    } catch (error) {
        console.error('Error creating contact enquiry:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to create contact enquiry' },
            { status: 500 }
        );
    }
}
