import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { uploadImage, uploadVideo } from '@/lib/fileUpload';

export const dynamic = 'force-dynamic';

// GET - Fetch all reels
export async function GET() {
    try {
        const reels = await prisma.reel.findMany({
            where: {
                deletedAt: null,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json({ success: true, data: reels });
    } catch (error) {
        console.error('Error fetching reels:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch reels' },
            { status: 500 }
        );
    }
}

// POST - Upload new reel
export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const title = formData.get('title') as string;
        const videoFile = formData.get('video') as File;
        const thumbnailFile = formData.get('thumbnail') as File;
        const link = formData.get('link') as string;

        if (!title || !videoFile || !thumbnailFile) {
            return NextResponse.json(
                { success: false, error: 'Title, video, and thumbnail are required' },
                { status: 400 }
            );
        }

        // Upload video to Cloudinary
        const videoUpload: any = await uploadVideo(videoFile, 'mnshenoy/reels');

        // Upload thumbnail to Cloudinary
        const thumbnailUpload: any = await uploadImage(thumbnailFile, 'mnshenoy/reels/thumbnails');

        // Save to database
        const reel = await prisma.reel.create({
            data: {
                title,
                videoUrl: videoUpload.secure_url,
                thumbnailUrl: thumbnailUpload.secure_url,
                link: link || null,
                views: '0',
            },
        });

        return NextResponse.json({ success: true, data: reel }, { status: 201 });
    } catch (error) {
        console.error('Error creating reel:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to create reel' },
            { status: 500 }
        );
    }
}
