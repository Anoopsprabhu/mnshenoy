"use client";

import styles from './ContactHome.module.css';

export default function ContactHome() {
    return (
        <section id="contact" className={`section ${styles.contactSection}`}>
            <div className={`container ${styles.content}`}>
                <div className={`${styles.textContainer} reveal`}>
                    <span className="section-subtitle">Get In Touch</span>
                    <h2 className="section-title">Let's Build Your Legacy</h2>
                    <p>
                        Ready to take the next step in your real estate or financial journey? Fill out the form and M.N. Shenoy's team will contact you shortly to discuss your vision.
                    </p>
                    <ul className={styles.benefitsList}>
                        <li>✓ Exclusive Real Estate Opportunities</li>
                        <li>✓ Strategic Wealth Management</li>
                        <li>✓ Personalized Business Consultation</li>
                    </ul>
                </div>

                <div className={`${styles.formContainer} reveal`}>
                    <form onSubmit={(e) => e.preventDefault()} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="name" className={styles.label}>Full Name</label>
                            <input type="text" id="name" className={styles.input} placeholder="M.N. Shenoy" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="email" className={styles.label}>Email Address</label>
                            <input type="email" id="email" className={styles.input} placeholder="shenoy@example.com" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="message" className={styles.label}>How can we help?</label>
                            <textarea id="message" className={styles.textarea} placeholder="I'm interested in..." required></textarea>
                        </div>

                        <button type="submit" className={`btn btn-accent ${styles.submitBtn}`}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
