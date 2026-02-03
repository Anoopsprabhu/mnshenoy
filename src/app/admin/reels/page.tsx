"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';
import { Reel } from '@/types';
import Modal from '@/components/ui/Modal';

export default function ReelsManagement() {
    const [reels, setReels] = useState<Reel[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [editingReel, setEditingReel] = useState<Reel | null>(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Modal States
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);
    const [successModalOpen, setSuccessModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    useEffect(() => {
        fetchReels();
    }, []);

    const fetchReels = async () => {
        try {
            const res = await fetch('/api/reels');
            const data = await res.json();
            if (data.success) {
                setReels(data.data);
            }
        } catch (error) {
            console.error('Error fetching reels:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setUploading(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData(e.currentTarget);
        const url = editingReel ? `/api/reels/${editingReel.id}` : '/api/reels';
        const method = editingReel ? 'PATCH' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                body: formData,
            });

            const data = await res.json();

            if (data.success) {
                const msg = editingReel ? 'Reel updated successfully!' : 'Reel uploaded successfully!';
                setModalMessage(msg);
                setSuccessModalOpen(true);

                fetchReels();
                if (!editingReel) e.currentTarget.reset();
                setEditingReel(null);
            } else {
                setMessage({ type: 'error', text: data.error || 'Operation failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Operation failed' });
        } finally {
            setUploading(false);
        }
    };

    const handleEdit = (reel: Reel) => {
        setEditingReel(reel);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingReel(null);
    };

    const handleDeleteClick = (id: string) => {
        setItemToDelete(id);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            const res = await fetch(`/api/reels/${itemToDelete}`, {
                method: 'DELETE',
            });

            const data = await res.json();

            if (data.success) {
                setDeleteModalOpen(false);
                setModalMessage('Reel deleted successfully!');
                setSuccessModalOpen(true);
                fetchReels();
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
                <h1>Manage Reels</h1>
                <p>Upload and manage video reels</p>
            </div>

            {message.text && (
                <div className={`${styles.message} ${styles[message.type]}`}>
                    {message.text}
                </div>
            )}

            <div className={styles.uploadForm}>
                <h2 style={{ color: 'var(--burgundy)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
                    {editingReel ? 'Edit Reel' : 'Upload New Reel'}
                </h2>
                <form onSubmit={handleSubmit} key={editingReel ? editingReel.id : 'new'}>
                    <div className={styles.formGroup}>
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="Enter reel title"
                            defaultValue={editingReel?.title || ''}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>External Link (Optional)</label>
                        <input
                            type="url"
                            name="link"
                            placeholder="https://instagram.com/..."
                            defaultValue={editingReel?.link || ''}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Video File {editingReel && '(Optional)'}</label>
                        <input type="file" name="video" accept="video/*" required={!editingReel} />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Thumbnail Image {editingReel && '(Optional)'}</label>
                        <input type="file" name="thumbnail" accept="image/*" required={!editingReel} />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className={styles.submitButton} disabled={uploading}>
                            {uploading ? 'Processing...' : (editingReel ? 'Update Reel' : 'Upload Reel')}
                        </button>
                        {editingReel && (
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

            <h2 style={{ color: 'var(--burgundy)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>All Reels</h2>

            {loading ? (
                <div className={styles.loading}>Loading reels...</div>
            ) : (
                <div className={styles.itemsGrid}>
                    {reels.map((reel) => (
                        <div key={reel.id} className={styles.itemCard}>
                            <img src={reel.thumbnailUrl} alt={reel.title} />
                            <div className={styles.itemInfo}>
                                <h3>{reel.title}</h3>
                                <p style={{ color: '#666', marginBottom: '1rem' }}>
                                    {reel.views} views
                                </p>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button
                                        onClick={() => handleEdit(reel)}
                                        className={styles.actionButton}
                                        style={{ flex: 1, background: 'var(--gold)', color: 'var(--dark-bg)' }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteClick(reel.id)}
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

            {!loading && reels.length === 0 && (
                <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
                    No reels uploaded yet.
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
                <p>Are you sure you want to delete this reel? This action cannot be undone.</p>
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
