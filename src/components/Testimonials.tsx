import styles from './Testimonials.module.css';
import { Star } from 'lucide-react';

export default function Testimonials() {
    const testimonials = [
        {
            id: 1,
            name: "Sarah Jenkins",
            role: "Homeowner",
            image: "https://randomuser.me/api/portraits/women/1.jpg",
            text: "LuxeEstate made finding our dream home an absolute joy. Their attention to detail and personalized service is unmatched.",
            rating: 5
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Investor",
            image: "https://randomuser.me/api/portraits/men/2.jpg",
            text: "The professionalism and market insight provided by the team helped me secure a fantastic investment property. Highly recommended!",
            rating: 5
        },
        {
            id: 3,
            name: "Emily & David",
            role: "First-time Buyers",
            image: "https://randomuser.me/api/portraits/women/3.jpg",
            text: "We were nervous about buying our first home, but the guidance we received made the process smooth and stress-free.",
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className={`section ${styles.testimonialsSection}`}>
            <div className="container">
                <div className="section-header reveal">
                    <span className="section-subtitle">Client Stories</span>
                    <h2 className="section-title">Testimonials</h2>
                    <p style={{ color: 'var(--cream-dark)' }}>
                        Building trust through exceptional service and consistent results.
                    </p>
                </div>

                <div className="grid grid-3">
                    {testimonials.map((t, index) => (
                        <div key={t.id} className={`${styles.testimonialCard} reveal`} style={{ transitionDelay: `${index * 0.15}s` }}>
                            <div className={styles.stars}>
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className={styles.text}>{t.text}</p>
                            <div className={styles.author}>
                                <img src={t.image} alt={t.name} className={styles.avatar} />
                                <div className={styles.info}>
                                    <h4>{t.name}</h4>
                                    <span>{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
