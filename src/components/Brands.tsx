import styles from './Brands.module.css';
import { ShieldCheck, Building2 } from 'lucide-react';

export default function Brands() {
    return (
        <section id="ecosystem" className={styles.brandsSection}>
            <div className="container">
                <div className="section-header reveal">
                    <span className="section-subtitle">Our Partners</span>
                    <h2 className="section-title">Business Ecosystem</h2>
                    <p style={{ color: 'var(--cream-dark)' }}>Strategies focused on building trust and delivering excellence through specialized platforms.</p>
                </div>

                <div className={styles.logos}>
                    <div className={`${styles.brand} reveal`}>
                        <div className={styles.iconWrapper}>
                            <ShieldCheck size={56} className={styles.legit} />
                        </div>
                        <h3 className={`${styles.brandName} ${styles.legit}`}>Ligit</h3>
                        <p className={styles.brandDesc}>Real estate documentation and legal matters expertise.</p>
                    </div>

                    <div className={`${styles.brand} reveal`}>
                        <div className={styles.iconWrapper}>
                            <Building2 size={56} className={styles.broker} />
                        </div>
                        <h3 className={`${styles.brandName} ${styles.broker}`}>brokr.in</h3>
                        <p className={styles.brandDesc}>Buying, selling, and marketing of premium properties.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
