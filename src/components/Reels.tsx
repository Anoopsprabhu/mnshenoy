import styles from './Reels.module.css';
import { Play, Eye } from 'lucide-react';

export default function Reels() {
    const reels = [
        { id: 1, title: "Luxury Penthouse in NYC", views: "1.2M", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600" },
        { id: 2, title: "Modern Villa Tour", views: "850K", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=600" },
        { id: 3, title: "Beachfront Paradise", views: "2.5M", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=600" },
        { id: 4, title: "Historic Estate Renovation", views: "900K", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600" },
    ];

    return (
        <section id="work" className={`section ${styles.reelsSection}`}>
            <div className="container">
                <div className="section-header reveal">
                    <span className="section-subtitle">Our Work</span>
                    <h2 className="section-title">Latest Reels</h2>
                    <p style={{ color: 'var(--cream-dark)' }}>
                        Expert insights and property showcases from M.N. Shenoy
                    </p>
                </div>

                <div className={`${styles.scrollContainer} reveal`}>
                    <div className={styles.reelsTrack}>
                        {reels.map((reel, index) => (
                            <div key={reel.id} className={styles.reelContainer}>
                                <div className={styles.imageWrapper}>
                                    <img src={reel.image} alt={reel.title} />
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
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
