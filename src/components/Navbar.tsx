"use client";

import Link from 'next/link';
import styles from './Navbar.module.css';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoScript}>M.N.Shenoy</span>
                    <span className={styles.logoTagline}>Finance · Real Estate · Business</span>
                </Link>

                <div className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
                    <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="/#about" onClick={() => setIsOpen(false)}>Vision</Link>
                    <Link href="/#partners" onClick={() => setIsOpen(false)}>Partners</Link>
                    <Link href="/#gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
                    <Link href="/#testimonials" onClick={() => setIsOpen(false)}>Testimonials</Link>
                    <div className={styles.ctaWrapper}>
                        <span className={styles.queryBanner}>Any queries?</span>
                        <Link href="/contact" className="btn btn-accent" onClick={() => setIsOpen(false)}>
                            Get Started
                        </Link>
                    </div>
                </div>

                <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </nav>
    );
}
