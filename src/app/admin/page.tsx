"use client";

import { useEffect, useState } from 'react';
import styles from './admin.module.css';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        reels: 0,
        gallery: 0,
        enquiries: 0,
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [reelsRes, galleryRes, enquiriesRes] = await Promise.all([
                fetch('/api/reels'),
                fetch('/api/gallery'),
                fetch('/api/contact'),
            ]);

            const reelsData = await reelsRes.json();
            const galleryData = await galleryRes.json();
            const enquiriesData = await enquiriesRes.json();

            setStats({
                reels: reelsData.data?.length || 0,
                gallery: galleryData.data?.length || 0,
                enquiries: enquiriesData.data?.length || 0,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    return (
        <div>
            <div className={styles.pageHeader}>
                <h1>Admin Dashboard</h1>
                <p>Manage your website content</p>
            </div>

            {message.text && (
                <div className={`${styles.message} ${styles[message.type]}`}>
                    {message.text}
                </div>
            )}

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <h3>Total Reels</h3>
                    <div className={styles.number}>{stats.reels}</div>
                    <div className={styles.label}>Video Reels</div>
                </div>

                <div className={styles.statCard}>
                    <h3>Gallery Images</h3>
                    <div className={styles.number}>{stats.gallery}</div>
                    <div className={styles.label}>Photos</div>
                </div>

                <div className={styles.statCard}>
                    <h3>Contact Enquiries</h3>
                    <div className={styles.number}>{stats.enquiries}</div>
                    <div className={styles.label}>Messages</div>
                </div>
            </div>

            <div className={styles.quickLinks}>
                <h2 style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>Quick Actions</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href="/admin/reels" className="btn btn-accent">Manage Reels</a>
                    <a href="/admin/gallery" className="btn btn-accent">Manage Gallery</a>
                    <a href="/admin/contact" className="btn btn-accent">View Enquiries</a>
                    <a href="/admin/settings" className="btn btn-accent">Site Settings</a>
                </div>
            </div>
        </div>
    );
}
