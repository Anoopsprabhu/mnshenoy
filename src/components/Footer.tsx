import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.col}>
                    <Link href="/" className={styles.logo}>
                        <span className={styles.logoScript}>M.N.Shenoy</span>
                        <span className={styles.logoTagline}>Finance · Real Estate · Business</span>
                    </Link>
                    <p className={styles.desc}>
                        Premium financial services, luxury real estate, and expert business consultation. Building legacies with trust and excellence.
                    </p>
                </div>

                <div className={styles.col}>
                    <h3>Quick Links</h3>
                    <ul className={styles.links}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/#work">Our Work</Link></li>
                        <li><Link href="/#about">About Us</Link></li>
                        <li><Link href="/#gallery">Gallery</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h3>Contact Us</h3>
                    <ul className={styles.contactInfo}>
                        <li><MapPin size={18} className="shrink-0" /> <span>Coastal House, Mangalore, India</span></li>
                        <li><Phone size={18} className="shrink-0" /> <span>+91 98765 43210</span></li>
                        <li><Mail size={18} className="shrink-0" /> <span>hello@mnshenoy.com</span></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h3>Follow Us</h3>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} M N Shenoy All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
