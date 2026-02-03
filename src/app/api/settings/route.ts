// Settings API for managing hero and vision section images
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { uploadImage } from '@/lib/fileUpload';

export const dynamic = 'force-dynamic';

// GET - Fetch site settings
export async function GET() {
    try {
        // Get the first (and only) settings record
        let settings = await prisma.siteSettings.findFirst();

        // If no settings exist, create default one
        if (!settings) {
            settings = await prisma.siteSettings.create({
                data: {
                    heroImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
                    visionImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                },
            });
        }

        return NextResponse.json({ success: true, data: settings });
    } catch (error) {
        console.error('Error fetching site settings:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch site settings' },
            { status: 500 }
        );
    }
}

// POST - Update site settings
export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const heroImageFile = formData.get('heroImage') as File | null;
        const visionImageFile = formData.get('visionImage') as File | null;

        // Get existing settings or create new one
        let settings = await prisma.siteSettings.findFirst();
        if (!settings) {
            settings = await prisma.siteSettings.create({
                data: {
                    heroImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
                    visionImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                },
            });
        }

        const updateData: any = {};

        // Upload hero image if provided
        if (heroImageFile && heroImageFile.size > 0) {
            const heroUpload: any = await uploadImage(heroImageFile, 'mnshenoy/site-settings');
            updateData.heroImage = heroUpload.secure_url;
        }

        // Upload vision image if provided
        if (visionImageFile && visionImageFile.size > 0) {
            const visionUpload: any = await uploadImage(visionImageFile, 'mnshenoy/site-settings');
            updateData.visionImage = visionUpload.secure_url;
        }

        // Update settings if there are changes
        if (Object.keys(updateData).length > 0) {
            settings = await prisma.siteSettings.update({
                where: { id: settings.id },
                data: updateData,
            });
        }

        return NextResponse.json({ success: true, data: settings });
    } catch (error) {
        console.error('Error updating site settings:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update site settings' },
            { status: 500 }
        );
    }
}
