"use client";

import { useState } from 'react';
import styles from './Brands.module.css';
import { ShieldCheck, Building2 } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

export default function Partners() {
    const [activePartner, setActivePartner] = useState<string | null>(null);

    const togglePartner = (partner: string) => {
        if (activePartner === partner) {
            setActivePartner(null);
        } else {
            setActivePartner(partner);
        }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.35,
                delayChildren: 0.1
            }
        }
    };

    const itemVariant: Variants = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <section id="partners" className={styles.brandsSection}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-subtitle">Our Partners</span>
                    <h2 className="section-title">Partners</h2>
                    <p style={{ color: 'var(--cream-dark)' }}>
                        Select a partner to learn more about our specialized services.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.logos}
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {/* Ligit Partner */}
                    <motion.div
                        variants={itemVariant}
                        className={`${styles.brand} ${activePartner === 'ligit' ? styles.active : ''}`}
                        onClick={() => togglePartner('ligit')}
                        style={{ cursor: 'pointer' }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className={styles.iconWrapper}>
                            <ShieldCheck size={56} className={styles.legit} />
                        </div>
                        <h3 className={`${styles.brandName} ${styles.legit}`}>Ligit</h3>

                        <div className={styles.brandContent} style={{
                            display: activePartner === 'ligit' ? 'block' : 'none',
                            animation: activePartner === 'ligit' ? 'fadeIn 0.5s ease' : 'none'
                        }}>
                            <p className={styles.brandDesc}>
                                For clients requiring assistance with real estate documentation and legal matters.
                            </p>
                        </div>

                        <p className={styles.tapHint} style={{
                            display: activePartner === 'ligit' ? 'none' : 'block',
                            fontSize: '0.8rem',
                            opacity: 0.7
                        }}>Tap to view details</p>
                    </motion.div>

                    {/* Brokr Partner */}
                    <motion.div
                        variants={itemVariant}
                        className={`${styles.brand} ${activePartner === 'brokr' ? styles.active : ''}`}
                        onClick={() => togglePartner('brokr')}
                        style={{ cursor: 'pointer' }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className={styles.iconWrapper}>
                            <Building2 size={56} className={styles.broker} />
                        </div>
                        <h3 className={`${styles.brandName} ${styles.broker}`}>brokr.in</h3>

                        <div className={styles.brandContent} style={{
                            display: activePartner === 'brokr' ? 'block' : 'none',
                            animation: activePartner === 'brokr' ? 'fadeIn 0.5s ease' : 'none'
                        }}>
                            <p className={styles.brandDesc}>
                                For clients interested in buying, selling, or marketing their properties.
                            </p>
                        </div>

                        <p className={styles.tapHint} style={{
                            display: activePartner === 'brokr' ? 'none' : 'block',
                            fontSize: '0.8rem',
                            opacity: 0.7
                        }}>Tap to view details</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
