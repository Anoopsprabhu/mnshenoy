"use client";

import { useEffect, useState, useRef } from 'react';
import styles from './Reels.module.css';
import { Play, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reel } from '@/types';
import { motion, Variants } from 'framer-motion';

export default function Reels() {
    const [reels, setReels] = useState<Reel[]>([]);
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchReels();
    }, []);

    const fetchReels = async () => {
        try {
            const res = await fetch('/api/reels');
            const data = await res.json();
            if (data.success && data.data) {
                setReels(data.data);
            }
        } catch (error) {
            console.error('Error fetching reels:', error);
        } finally {
            setLoading(false);
        }
    };

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth * 0.8;
            const newScrollLeft = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

            scrollRef.current.scrollTo({
                left: newScrollLeft,
                behavior: 'smooth'
            });
        }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariant: Variants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <section id="work" className={`section ${styles.reelsSection}`}>
            <div className="container">
                <div className={styles.headerContainer}>
                    <motion.div
                        className="section-header"
                        style={{ textAlign: 'left', margin: 0 }}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-subtitle">Our Work</span>
                        <h2 className="section-title">Latest Reels</h2>
                    </motion.div>
                    <div className={styles.controls}>
                        <button onClick={() => scroll('left')} className={styles.controlBtn} aria-label="Previous">
                            <ChevronLeft size={24} />
                        </button>
                        <button onClick={() => scroll('right')} className={styles.controlBtn} aria-label="Next">
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--cream-dark)' }}>
                        Loading reels...
                    </div>
                ) : (
                    <motion.div
                        className={styles.scrollContainer}
                        ref={scrollRef}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            className={styles.reelsTrack}
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {[...reels, ...reels, ...reels].map((reel, index) => (
                                <motion.div
                                    key={`${reel.id}-${index}`}
                                    variants={itemVariant}
                                    className={styles.reelContainer}
                                    onClick={() => window.open(reel.link || reel.videoUrl, '_blank')}
                                    style={{ cursor: 'pointer' }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <div className={styles.imageWrapper}>
                                        <img src={reel.thumbnailUrl} alt={reel.title} />
                                        <div className={styles.playIcon}>
                                            <Play size={28} fill="var(--gold)" color="var(--gold)" />
                                        </div>
                                    </div>
                                    <div className={styles.reelInfo}>
                                        <h3 className={styles.reelTitle}>{reel.title}</h3>
                                        <span className={styles.reelViews}>
                                            <Eye size={16} /> {reel.views} views
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                )}

                {!loading && reels.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--cream-dark)' }}>
                        No reels available yet.
                    </div>
                )}
            </div>
        </section>
    );
}
