"use client";

import styles from './contact.module.css';
import formStyles from '@/components/ContactHome.module.css'; // Reuse form styles
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
    return (
        <>
            <header className={`${styles.pageHeader} reveal`}>
                <div className="container">
                    <h1 className={styles.title}>Let's Build Your Legacy</h1>
                    <p className={styles.subtitle}>
                        Have questions about luxury real estate, financial strategies, or business growth? M.N. Shenoy and his team are here to guide you.
                    </p>
                </div>
            </header>

            <section className={styles.contactContainer}>
                <div className={`container ${styles.grid}`}>

                    <div className={styles.infoWrapper}>
                        <div className={styles.infoCard}>
                            <div className={`${styles.infoItem} reveal`}>
                                <div className={styles.iconBox}><MapPin size={24} /></div>
                                <div className={styles.infoContent}>
                                    <h3>Our Location</h3>
                                    <p>Coastal House, Mangalore<br />Karnataka, India</p>
                                </div>
                            </div>

                            <div className={`${styles.infoItem} reveal`}>
                                <div className={styles.iconBox}><Phone size={24} /></div>
                                <div className={styles.infoContent}>
                                    <h3>Phone</h3>
                                    <p>+91 98765 43210<br />+91 824 123456</p>
                                </div>
                            </div>

                            <div className={`${styles.infoItem} reveal`}>
                                <div className={styles.iconBox}><Mail size={24} /></div>
                                <div className={styles.infoContent}>
                                    <h3>Email</h3>
                                    <p>hello@mnshenoy.com<br />consult@mnshenoy.com</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <div className={styles.iconBox}><Clock size={24} /></div>
                                <div className={styles.infoContent}>
                                    <h3>Office Hours</h3>
                                    <p>Mon-Fri: 9am - 6pm<br />Sat: 10am - 4pm<br />Sun: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.formBox} reveal`}>
                        <h2>Send a Message</h2>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div className={formStyles.inputGroup} style={{ marginBottom: 0 }}>
                                    <label htmlFor="fname" className={formStyles.label}>First Name</label>
                                    <input type="text" id="fname" className={formStyles.input} placeholder="M.N." required />
                                </div>
                                <div className={formStyles.inputGroup} style={{ marginBottom: 0 }}>
                                    <label htmlFor="lname" className={formStyles.label}>Last Name</label>
                                    <input type="text" id="lname" className={formStyles.input} placeholder="Shenoy" required />
                                </div>
                            </div>

                            <div className={formStyles.inputGroup}>
                                <label htmlFor="email" className={formStyles.label}>Email Address</label>
                                <input type="email" id="email" className={formStyles.input} placeholder="hello@mnshenoy.com" required />
                            </div>

                            <div className={formStyles.inputGroup}>
                                <label htmlFor="message" className={formStyles.label}>How can we help you?</label>
                                <textarea id="message" className={formStyles.textarea} placeholder="I am interested in..." required></textarea>
                            </div>

                            <button type="submit" className={`btn btn-accent ${formStyles.submitBtn}`}>
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </>
    );
}
