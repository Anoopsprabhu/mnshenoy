import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { uploadImage } from '@/lib/fileUpload';

// DELETE - Remove gallery image by ID
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Soft delete
        const image = await prisma.galleryImage.update({
            where: { id },
            data: {
                deletedAt: new Date(),
            },
        });

        return NextResponse.json({ success: true, data: image });
    } catch (error) {
        console.error('Error deleting gallery image:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to delete gallery image' },
            { status: 500 }
        );
    }
}

// PATCH - Update gallery image by ID
export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const title = formData.get('title') as string;
        const imageFile = formData.get('image') as File | null;

        const updateData: any = {};
        if (title) updateData.title = title;

        if (imageFile && imageFile.size > 0) {
            const imageUpload: any = await uploadImage(imageFile, 'mnshenoy/gallery');
            updateData.imageUrl = imageUpload.secure_url;
        }

        const image = await prisma.galleryImage.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json({ success: true, data: image });
    } catch (error) {
        console.error('Error updating gallery image:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update gallery image' },
            { status: 500 }
        );
    }
}
