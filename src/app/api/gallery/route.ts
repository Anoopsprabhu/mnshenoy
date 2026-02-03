import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { uploadImage } from '@/lib/fileUpload';

export const dynamic = 'force-dynamic';

// GET - Fetch all gallery images
export async function GET() {
    try {
        const images = await prisma.galleryImage.findMany({
            where: {
                deletedAt: null,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json({ success: true, data: images });
    } catch (error) {
        console.error('Error fetching gallery images:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch gallery images' },
            { status: 500 }
        );
    }
}

// POST - Upload new gallery image
export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const title = formData.get('title') as string;
        const imageFile = formData.get('image') as File;

        if (!title || !imageFile) {
            return NextResponse.json(
                { success: false, error: 'Title and image are required' },
                { status: 400 }
            );
        }

        // Upload image to Cloudinary
        const imageUpload: any = await uploadImage(imageFile, 'mnshenoy/gallery');

        // Save to database
        const image = await prisma.galleryImage.create({
            data: {
                title,
                imageUrl: imageUpload.secure_url,
            },
        });

        return NextResponse.json({ success: true, data: image }, { status: 201 });
    } catch (error) {
        console.error('Error creating gallery image:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to create gallery image' },
            { status: 500 }
        );
    }
}
