"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';
import { ArrowRight, TrendingUp } from 'lucide-react';

export default function Hero() {
    // Use empty initial state to prevent flash of old/default image
    const [heroImage, setHeroImage] = useState('');

    useEffect(() => {
        fetchHeroImage();
    }, []);

    const fetchHeroImage = async () => {
        try {
            const res = await fetch('/api/settings');
            const data = await res.json();
            if (data.success && data.data.heroImage) {
                // Append timestamp to force cache refresh
                setHeroImage(`${data.data.heroImage}?t=${new Date().getTime()}`);
            }
        } catch (error) {
            console.error('Error fetching hero image:', error);
        }
    };

    return (
        <section className={styles.hero}>
            <div className={styles.cityscape}></div>
            <div className={`container ${styles.grid}`}>
                <div className={styles.content}>
                    <h1 className={`${styles.title} reveal`} style={{ transitionDelay: '0.3s' }}>
                        Building Legacies,<br />
                        Creating Wealth
                    </h1>

                    <p className={`${styles.subtitle} reveal`} style={{ transitionDelay: '0.4s' }}>
                        Premium financial services, exclusive real estate opportunities, and strategic business consultation.
                        Where expertise meets excellence, and your vision becomes reality.
                    </p>

                    <div className={`${styles.actions} reveal`} style={{ transitionDelay: '0.5s' }}>
                        <Link href="/contact" className="btn btn-accent">
                            Start Your Journey <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

                <div className={`${styles.photoContainer} reveal`} style={{ transitionDelay: '0.6s' }}>
                    <div className={styles.photoWrapper}>
                        <img
                            src={heroImage}
                            alt="M.N. Shenoy"
                            className={styles.portrait}
                        />

                    </div>
                </div>
            </div>

            {/* Decor lines removed */}

            <div className={styles.scrollIndicator}>
                Discover More
            </div>
        </section>
    );
}
