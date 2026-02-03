"use client";

import { useEffect, useState } from 'react';
import styles from './About.module.css';
import { motion, Variants } from 'framer-motion';

export default function About() {
    const [visionImage, setVisionImage] = useState('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80');

    useEffect(() => {
        fetchVisionImage();
    }, []);

    const fetchVisionImage = async () => {
        try {
            const res = await fetch('/api/settings');
            const data = await res.json();
            if (data.success && data.data.visionImage) {
                setVisionImage(data.data.visionImage);
            }
        } catch (error) {
            console.error('Error fetching vision image:', error);
        }
    };

    const fadeIn: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.1
            }
        }
    };

    const statItemVariant: Variants = {
        hidden: { opacity: 0, y: 40, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } // polished easeOutQuint-like curve
        }
    };

    return (
        <section id="about" className={`section ${styles.aboutSection}`}>
            <div className={`container ${styles.content}`}>
                <motion.div
                    className={styles.imageContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeIn}
                >
                    <img
                        src={visionImage}
                        alt="Modern Luxury Building"
                    />
                </motion.div>

                <motion.div
                    className={styles.textContent}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <motion.span variants={fadeIn} className="section-subtitle">Vision & Strategy</motion.span>
                    <motion.h2 variants={fadeIn} className="section-title">Cultivating Trust & Authority</motion.h2>
                    <motion.p variants={fadeIn}>
                        Our vision is to cultivate a strong, trusted personal brand for <strong>M.N. Shenoy</strong> across key social media platforms. By creating and distributing high-quality, informative content such as reels and podcasts, we position Mr. Shenoy as a go-to authority in the real estate sector.
                    </motion.p>
                    <motion.p variants={fadeIn}>
                        Our vision is to cultivate a strong, trusted personal brand for <strong>M.N. Shenoy</strong>. By acting as a guide and strategic partner, we empower clients to navigate complex financial/real-estate landscapes with confidence.
                    </motion.p>
                    <motion.p variants={fadeIn}>
                        We focus on long-term value creation, ensuring that every decision contributes to a legacy of wealth and stability.
                    </motion.p>
                    {/* Ecosystem list removed per request */}

                    <motion.div
                        className={styles.stats}
                        variants={staggerContainer}
                    >
                        <motion.div className={styles.statItem} variants={statItemVariant}>
                            <h4>10+</h4>
                            <p>Years Experience</p>
                        </motion.div>
                        <motion.div className={styles.statItem} variants={statItemVariant}>
                            <h4>500+</h4>
                            <p>Properties Sold</p>
                        </motion.div>
                        <motion.div className={styles.statItem} variants={statItemVariant}>
                            <h4>98%</h4>
                            <p>Client Satisfaction</p>
                        </motion.div>
                        <motion.div className={styles.statItem} variants={statItemVariant}>
                            <h4>$200M+</h4>
                            <p>Sales Volume</p>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
