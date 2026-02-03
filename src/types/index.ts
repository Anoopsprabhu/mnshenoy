export interface Reel {
    id: string;
    title: string;
    videoUrl: string;
    thumbnailUrl: string;
    link?: string | null;
    views: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface GalleryImage {
    id: string;
    title: string;
    imageUrl: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ContactEnquiry {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    message: string;
    status: 'new' | 'read' | 'archived';
    createdAt: Date;
    updatedAt: Date;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}
