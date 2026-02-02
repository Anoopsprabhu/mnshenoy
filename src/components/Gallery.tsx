import styles from './Gallery.module.css';

export default function Gallery() {
    const images = [
        { id: 1, url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800", title: "Luxury Estate" },
        { id: 2, url: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=800", title: "Modern Interior" },
        { id: 3, url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800", title: "Elegant Living" },
        { id: 4, url: "https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=800", title: "Private Villa" },
        { id: 5, url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800", title: "Mansion Gathers" },
        { id: 6, url: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=800", title: "Urban Penthouse" },
    ];

    return (
        <section id="gallery" className={`section ${styles.gallerySection}`}>
            <div className="container">
                <div className="section-header reveal">
                    <span className="section-subtitle">Portfolio</span>
                    <h2 className="section-title">Gallery Of Work</h2>
                    <p style={{ color: 'var(--cream-dark)' }}>
                        A showcase of premium properties and successful financial strategies delivered by M.N. Shenoy.
                    </p>
                </div>

                <div className={styles.galleryGrid}>
                    {images.map((item, index) => (
                        <div key={item.id} className={`${styles.galleryItem} reveal`} style={{ transitionDelay: `${index * 0.1}s` }}>
                            <img src={item.url} alt={item.title} className={styles.image} />
                            <div className={styles.overlay}>
                                <span className={styles.itemTitle}>{item.title}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
