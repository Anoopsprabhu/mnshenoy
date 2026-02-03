"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';
import Modal from '@/components/ui/Modal';

interface SiteSettings {
    id: string;
    heroImage: string | null;
    visionImage: string | null;
}

export default function SiteSettingsManagement() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [heroPreview, setHeroPreview] = useState<string | null>(null);
    const [visionPreview, setVisionPreview] = useState<string | null>(null);
    const [successModalOpen, setSuccessModalOpen] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch('/api/settings');
            const data = await res.json();
            if (data.success) {
                setSettings(data.data);
                setHeroPreview(data.data.heroImage);
                setVisionPreview(data.data.visionImage);
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleHeroImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setHeroPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleVisionImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setVisionPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setUploading(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData(e.currentTarget);

        try {
            const res = await fetch('/api/settings', {
                method: 'POST',
                body: formData,
            });

            const data = await res.json();

            if (data.success) {
                // Force reload of images using timestamp if needed locally, though standard cache busting was added to Hero
                setSuccessModalOpen(true);
                fetchSettings();
            } else {
                setMessage({ type: 'error', text: data.error || 'Update failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Update failed' });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            <div className={styles.pageHeader}>
                <h1>Site Settings</h1>
                <p>Manage hero and vision section images</p>
            </div>

            {message.text && (
                <div className={`${styles.message} ${styles[message.type]}`}>
                    {message.text}
                </div>
            )}

            {loading ? (
                <div className={styles.loading}>Loading settings...</div>
            ) : (
                <div className={styles.uploadForm}>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label>Hero Section Image</label>
                            <input
                                type="file"
                                name="heroImage"
                                accept="image/*"
                                onChange={handleHeroImageChange}
                            />
                            {heroPreview && (
                                <div style={{ marginTop: '1rem' }}>
                                    <img
                                        src={heroPreview}
                                        alt="Hero preview"
                                        style={{
                                            maxWidth: '400px',
                                            maxHeight: '300px',
                                            borderRadius: '12px',
                                            border: '2px solid var(--gold)',
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label>Vision & Strategy Section Image</label>
                            <input
                                type="file"
                                name="visionImage"
                                accept="image/*"
                                onChange={handleVisionImageChange}
                            />
                            {visionPreview && (
                                <div style={{ marginTop: '1rem' }}>
                                    <img
                                        src={visionPreview}
                                        alt="Vision preview"
                                        style={{
                                            maxWidth: '400px',
                                            maxHeight: '300px',
                                            borderRadius: '12px',
                                            border: '2px solid var(--gold)',
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={uploading}
                        >
                            {uploading ? 'Saving...' : 'Save Settings'}
                        </button>
                    </form>
                </div>
            )}

            <Modal
                isOpen={successModalOpen}
                onClose={() => setSuccessModalOpen(false)}
                title="Success"
                confirmText="OK"
                onConfirm={() => setSuccessModalOpen(false)}
            >
                <p>Settings updated successfully!</p>
            </Modal>
        </div>
    );
}
