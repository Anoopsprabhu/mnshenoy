import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={`section ${styles.aboutSection}`}>
            <div className={`container ${styles.content}`}>
                <div className={`${styles.imageContainer} reveal`}>
                    <img
                        src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Modern Luxury Building"
                    />
                </div>

                <div className={`${styles.textContent} reveal`}>
                    <span className="section-subtitle">Vision & Strategy</span>
                    <h2 className="section-title">Cultivating Trust & Authority</h2>
                    <p>
                        Our vision is to cultivate a strong, trusted personal brand for <strong>M.N. Shenoy</strong> across key social media platforms. By creating and distributing high-quality, informative content such as reels and podcasts, we position Mr. Shenoy as a go-to authority in the real estate sector.
                    </p>
                    <p>
                        This builds a community of engaged followers and generates a consistent flow of qualified leads, which are then strategically channeled to our specialized ecosystem:
                    </p>
                    <ul className={styles.ecosystemList}>
                        <li>
                            <strong>Ligit:</strong> For clients requiring assistance with real estate documentation and legal matters.
                        </li>
                        <li>
                            <strong>brokr.in:</strong> For clients interested in buying, selling, or marketing their properties.
                        </li>
                    </ul>
                    <p>
                        This integrated approach ensures that the personal brand of M.N. Shenoy not only builds trust and authority but also directly contributes to the growth of his business ecosystem.
                    </p>

                    <div className={styles.stats}>
                        <div className={`${styles.statItem} reveal`} style={{ transitionDelay: '0.1s' }}>
                            <h4>10+</h4>
                            <p>Years Experience</p>
                        </div>
                        <div className={`${styles.statItem} reveal`} style={{ transitionDelay: '0.2s' }}>
                            <h4>500+</h4>
                            <p>Properties Sold</p>
                        </div>
                        <div className={`${styles.statItem} reveal`} style={{ transitionDelay: '0.3s' }}>
                            <h4>98%</h4>
                            <p>Client Satisfaction</p>
                        </div>
                        <div className={`${styles.statItem} reveal`} style={{ transitionDelay: '0.4s' }}>
                            <h4>$200M+</h4>
                            <p>Sales Volume</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
