"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';
import { GalleryImage } from '@/types';
import Modal from '@/components/ui/Modal';

export default function GalleryManagement() {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Modal States
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);
    const [successModalOpen, setSuccessModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const res = await fetch('/api/gallery');
            const data = await res.json();
            if (data.success) {
                setImages(data.data);
            }
        } catch (error) {
            console.error('Error fetching gallery:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setUploading(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData(e.currentTarget);
        const url = editingImage ? `/api/gallery/${editingImage.id}` : '/api/gallery';
        const method = editingImage ? 'PATCH' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                body: formData,
            });

            const data = await res.json();

            if (data.success) {
                const msg = editingImage ? 'Image updated successfully!' : 'Image uploaded successfully!';
                setModalMessage(msg);
                setSuccessModalOpen(true);

                fetchImages();
                if (!editingImage) e.currentTarget.reset();
                setEditingImage(null);
            } else {
                setMessage({ type: 'error', text: data.error || 'Operation failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Operation failed' });
        } finally {
            setUploading(false);
        }
    };

    const handleEdit = (image: GalleryImage) => {
        setEditingImage(image);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingImage(null);
    };

    const handleDeleteClick = (id: string) => {
        setItemToDelete(id);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            const res = await fetch(`/api/gallery/${itemToDelete}`, {
                method: 'DELETE',
            });

            const data = await res.json();

            if (data.success) {
                setDeleteModalOpen(false);
                setModalMessage('Image deleted successfully!');
                setSuccessModalOpen(true);
                fetchImages();
            } else {
                setMessage({ type: 'error', text: data.error || 'Delete failed' });
                setDeleteModalOpen(false);
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Delete failed' });
            setDeleteModalOpen(false);
        }
    };

    return (
        <div>
            <div className={styles.pageHeader}>
                <h1>Manage Gallery</h1>
                <p>Upload and manage gallery images</p>
            </div>

            {message.text && (
                <div className={`${styles.message} ${styles[message.type]}`}>
                    {message.text}
                </div>
            )}

            <div className={styles.uploadForm}>
                <h2 style={{ color: 'var(--burgundy)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
                    {editingImage ? 'Edit Image' : 'Upload New Image'}
                </h2>
                <form onSubmit={handleSubmit} key={editingImage ? editingImage.id : 'new'}>
                    <div className={styles.formGroup}>
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="Enter image title"
                            defaultValue={editingImage?.title || ''}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Image File {editingImage && '(Optional)'}</label>
                        <input type="file" name="image" accept="image/*" required={!editingImage} />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className={styles.submitButton} disabled={uploading}>
                            {uploading ? 'Processing...' : (editingImage ? 'Update Image' : 'Upload Image')}
                        </button>
                        {editingImage && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className={styles.actionButton}
                                style={{ background: '#f5f5f5', color: '#666', border: '1px solid #ddd' }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <h2 style={{ color: 'var(--burgundy)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>All Images</h2>

            {loading ? (
                <div className={styles.loading}>Loading images...</div>
            ) : (
                <div className={styles.itemsGrid}>
                    {images.map((image) => (
                        <div key={image.id} className={styles.itemCard}>
                            <img src={image.imageUrl} alt={image.title} />
                            <div className={styles.itemInfo}>
                                <h3>{image.title}</h3>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button
                                        onClick={() => handleEdit(image)}
                                        className={styles.actionButton}
                                        style={{ flex: 1, background: 'var(--gold)', color: 'var(--dark-bg)' }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteClick(image.id)}
                                        className={styles.deleteButton}
                                        style={{ flex: 1 }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && images.length === 0 && (
                <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
                    No images uploaded yet.
                </p>
            )}

            {/* Modals */}
            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Confirm Deletion"
                confirmText="Delete"
                onConfirm={confirmDelete}
                isConfirmDestructive
            >
                <p>Are you sure you want to delete this image? This action cannot be undone.</p>
            </Modal>

            <Modal
                isOpen={successModalOpen}
                onClose={() => setSuccessModalOpen(false)}
                title="Success"
                confirmText="OK"
                onConfirm={() => setSuccessModalOpen(false)}
            >
                <p>{modalMessage}</p>
            </Modal>
        </div>
    );
}
