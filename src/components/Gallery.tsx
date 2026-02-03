"use client";

import { useEffect, useState } from 'react';
import styles from './Gallery.module.css';
import { GalleryImage } from '@/types';
import { motion, Variants } from 'framer-motion';

export default function Gallery() {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGallery();
    }, []);

    const fetchGallery = async () => {
        try {
            const res = await fetch('/api/gallery');
            const data = await res.json();
            if (data.success && data.data) {
                setImages(data.data);
            }
        } catch (error) {
            console.error('Error fetching gallery:', error);
        } finally {
            setLoading(false);
        }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariant: Variants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: "backOut" }
        }
    };

    return (
        <section id="gallery" className={`section ${styles.gallerySection}`}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-subtitle">Portfolio</span>
                    <h2 className="section-title">Our Gallery</h2>
                    <p style={{ color: 'var(--cream-dark)' }}>
                        A showcase of premium properties and successful financial strategies delivered by M.N. Shenoy.
                    </p>
                </motion.div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--cream-dark)' }}>
                        Loading gallery...
                    </div>
                ) : (
                    <motion.div
                        className={styles.galleryGrid}
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {images.map((item, index) => (
                            <motion.div
                                key={item.id}
                                className={styles.galleryItem}
                                variants={itemVariant}
                                whileHover={{ scale: 1.03, y: -5 }}
                            >
                                <img src={item.imageUrl} alt={item.title} className={styles.image} />
                                <div className={styles.overlay}>
                                    <span className={styles.itemTitle}>{item.title}</span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {!loading && images.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--cream-dark)' }}>
                        No gallery images available yet.
                    </div>
                )}
            </div>
        </section>
    );
}

