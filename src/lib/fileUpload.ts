import { writeFile } from 'fs/promises';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';

/**
 * Upload file to local uploads directory
 * @param file - File to upload
 * @param subfolder - Subfolder within uploads (e.g., 'reels', 'gallery', 'site-settings')
 * @returns Object with secure_url (public URL path)
 */
export async function uploadFile(file: File, subfolder: string = ''): Promise<{ secure_url: string }> {
    try {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Create unique filename with timestamp
        const timestamp = Date.now();
        const originalName = file.name.replace(/\s+/g, '-'); // Replace spaces with hyphens
        const filename = `${timestamp}-${originalName}`;

        // Determine upload path
        const uploadDir = join(process.cwd(), 'public', 'uploads', subfolder);

        // Create directory if it doesn't exist
        if (!existsSync(uploadDir)) {
            mkdirSync(uploadDir, { recursive: true });
        }

        // Write file
        const filepath = join(uploadDir, filename);
        await writeFile(filepath, buffer);

        // Return public URL path
        const publicUrl = `/uploads/${subfolder ? subfolder + '/' : ''}${filename}`;

        return { secure_url: publicUrl };
    } catch (error) {
        console.error('Error uploading file:', error);
        throw new Error('Failed to upload file');
    }
}

/**
 * Upload image to local uploads directory
 */
export async function uploadImage(file: File, folder: string = 'images') {
    return uploadFile(file, folder);
}

/**
 * Upload video to local uploads directory
 */
export async function uploadVideo(file: File, folder: string = 'videos') {
    return uploadFile(file, folder);
}
