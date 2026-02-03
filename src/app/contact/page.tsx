"use client";

import { useState } from 'react';
import styles from './contact.module.css';
import formStyles from '@/components/ContactHome.module.css'; // Reuse form styles
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData(e.currentTarget);
        const data = {
            firstName: formData.get('fname') as string,
            lastName: formData.get('lname') as string,
            email: formData.get('email') as string,
            message: formData.get('message') as string,
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            console.log('Response status:', res.status);
            console.log('Response ok:', res.ok);

            if (!res.ok) {
                const errorData = await res.json();
                console.error('Error response:', errorData);
                setMessage({ type: 'error', text: errorData.error || 'Failed to send message. Please try again.' });
                return;
            }

            const result = await res.json();
            console.log('Success response:', result);

            if (result.success) {
                setMessage({ type: 'success', text: 'Thank you! Your message has been sent successfully.' });
                e.currentTarget.reset();
            } else {
                setMessage({ type: 'error', text: result.error || 'Failed to send message. Please try again.' });
            }
        } catch (error) {
            console.error('Fetch error:', error);
            setMessage({ type: 'error', text: 'Failed to send message. Please try again.' });
        } finally {
            setSubmitting(false);
        }
    };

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

                        {message.text && (
                            <div style={{
                                padding: '1rem',
                                borderRadius: '8px',
                                marginBottom: '1.5rem',
                                background: message.type === 'success' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 68, 68, 0.2)',
                                border: `1px solid ${message.type === 'success' ? 'rgba(76, 175, 80, 0.5)' : 'rgba(255, 68, 68, 0.5)'}`,
                                color: message.type === 'success' ? '#4caf50' : '#ff4444',
                            }}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div className={formStyles.inputGroup} style={{ marginBottom: 0 }}>
                                    <label htmlFor="fname" className={formStyles.label}>First Name</label>
                                    <input type="text" id="fname" name="fname" className={formStyles.input} placeholder="M.N." required />
                                </div>
                                <div className={formStyles.inputGroup} style={{ marginBottom: 0 }}>
                                    <label htmlFor="lname" className={formStyles.label}>Last Name</label>
                                    <input type="text" id="lname" name="lname" className={formStyles.input} placeholder="Shenoy" required />
                                </div>
                            </div>

                            <div className={formStyles.inputGroup}>
                                <label htmlFor="email" className={formStyles.label}>Email Address</label>
                                <input type="email" id="email" name="email" className={formStyles.input} placeholder="hello@mnshenoy.com" required />
                            </div>

                            <div className={formStyles.inputGroup}>
                                <label htmlFor="message" className={formStyles.label}>How can we help you?</label>
                                <textarea id="message" name="message" className={formStyles.textarea} placeholder="I am interested in..." required></textarea>
                            </div>

                            <button type="submit" className={`btn btn-accent ${formStyles.submitBtn}`} disabled={submitting}>
                                {submitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </>
    );
}
