"use client";

import { useState } from 'react';
import styles from './ContactHome.module.css';

export default function ContactHome() {
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget; // Capture form reference
        setSubmitting(true);
        setMessage({ type: '', text: '' });

        const formData = new FormData(form);
        const fullName = formData.get('name') as string;
        const nameParts = fullName.trim().split(/\s+/);
        const firstName = nameParts[0] || 'Client';
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : 'User';

        const data = {
            firstName,
            lastName,
            email: formData.get('email') as string,
            message: formData.get('message') as string,
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (result.success) {
                setMessage({ type: 'success', text: 'Thank you! Your message has been sent successfully.' });
                form.reset(); // Use captured reference
            } else {
                setMessage({ type: 'error', text: result.error || 'Failed to send message.' });
            }
        } catch (error) {
            console.error('Contact form submission error:', error);
            setMessage({ type: 'error', text: 'Failed to send message. Please try again.' });
        } finally {
            setSubmitting(false);
        }
    };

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
                    {message.text && (
                        <div style={{
                            padding: '1rem',
                            borderRadius: '8px',
                            marginBottom: '1rem',
                            background: message.type === 'success' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 68, 68, 0.2)',
                            border: `1px solid ${message.type === 'success' ? 'rgba(76, 175, 80, 0.5)' : 'rgba(255, 68, 68, 0.5)'}`,
                            color: message.type === 'success' ? '#4caf50' : '#ff4444',
                        }}>
                            {message.text}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="name" className={styles.label}>Full Name</label>
                            <input type="text" id="name" name="name" className={styles.input} placeholder="M.N. Shenoy" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="email" className={styles.label}>Email Address</label>
                            <input type="email" id="email" name="email" className={styles.input} placeholder="shenoy@example.com" required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="message" className={styles.label}>How can we help?</label>
                            <textarea id="message" name="message" className={styles.textarea} placeholder="I'm interested in..." required></textarea>
                        </div>

                        <button type="submit" className={`btn btn-accent ${styles.submitBtn}`} disabled={submitting}>
                            {submitting ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
