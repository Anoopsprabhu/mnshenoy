import Link from 'next/link';
import styles from './Hero.module.css';
import { ArrowRight, TrendingUp } from 'lucide-react';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.cityscape}></div>
            <div className={`container ${styles.grid}`}>
                <div className={styles.content}>
                    <div className={styles.brandName}>M.N.Shenoy</div>
                    <div className={styles.tagline}>Finance · Real Estate · Business</div>

                    <h1 className={styles.title}>
                        Building Legacies,<br />
                        Creating Wealth
                    </h1>

                    <p className={styles.subtitle}>
                        Premium financial services, exclusive real estate opportunities, and strategic business consultation.
                        Where expertise meets excellence, and your vision becomes reality.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/contact" className="btn btn-accent">
                            Start Your Journey <ArrowRight size={20} />
                        </Link>
                        <Link href="#work" className="btn btn-secondary">
                            <TrendingUp size={20} /> Our Work
                        </Link>
                    </div>
                </div>

                <div className={styles.photoContainer}>
                    <div className={styles.photoWrapper}>
                        <img
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                            alt="M.N. Shenoy"
                            className={styles.portrait}
                        />
                        <div className={styles.photoFrame}></div>
                    </div>
                </div>
            </div>

            <div className={styles.decorLine}></div>
            <div className={styles.decorLine}></div>

            <div className={styles.scrollIndicator}>
                Discover More
            </div>
        </section>
    );
}
