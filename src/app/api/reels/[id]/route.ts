import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { uploadImage, uploadVideo } from '@/lib/fileUpload';

// DELETE - Remove reel by ID
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Soft delete
        const reel = await prisma.reel.update({
            where: { id },
            data: {
                deletedAt: new Date(),
            },
        });

        return NextResponse.json({ success: true, data: reel });
    } catch (error) {
        console.error('Error deleting reel:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to delete reel' },
            { status: 500 }
        );
    }
}

// PATCH - Update reel by ID
export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const title = formData.get('title') as string;
        const videoFile = formData.get('video') as File | null;
        const thumbnailFile = formData.get('thumbnail') as File | null;
        const link = formData.get('link') as string;

        const updateData: any = {};
        if (title) updateData.title = title;
        updateData.link = link || null;

        if (videoFile && videoFile.size > 0) {
            const videoUpload: any = await uploadVideo(videoFile, 'mnshenoy/reels');
            updateData.videoUrl = videoUpload.secure_url;
        }

        if (thumbnailFile && thumbnailFile.size > 0) {
            const thumbnailUpload: any = await uploadImage(thumbnailFile, 'mnshenoy/reels/thumbnails');
            updateData.thumbnailUrl = thumbnailUpload.secure_url;
        }

        const reel = await prisma.reel.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json({ success: true, data: reel });
    } catch (error) {
        console.error('Error updating reel:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update reel' },
            { status: 500 }
        );
    }
}
