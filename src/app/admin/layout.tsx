"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './admin.module.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        const auth = sessionStorage.getItem('admin_auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple password check (in production, use proper authentication)
        if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === 'admin123') {
            sessionStorage.setItem('admin_auth', 'true');
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Invalid password');
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('admin_auth');
        setIsAuthenticated(false);
        router.push('/');
    };

    if (!isAuthenticated) {
        return (
            <div className={styles.loginContainer}>
                <div className={styles.loginBox}>
                    <h1>Admin Login</h1>
                    <form onSubmit={handleLogin}>
                        <input
                            type="password"
                            placeholder="Enter admin password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={styles.loginInput}
                        />
                        {error && <p className={styles.error}>{error}</p>}
                        <button type="submit" className={styles.loginButton}>
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.adminLayout}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h2>Admin Panel</h2>
                </div>
                <nav className={styles.nav}>
                    <a href="/admin" className={styles.navLink}>Dashboard</a>
                    <a href="/admin/reels" className={styles.navLink}>Reels</a>
                    <a href="/admin/gallery" className={styles.navLink}>Gallery</a>
                    <a href="/admin/contact" className={styles.navLink}>Contact Enquiries</a>
                    <a href="/admin/settings" className={styles.navLink}>Site Settings</a>
                </nav>
                <button onClick={handleLogout} className={styles.logoutButton}>
                    Logout
                </button>
            </aside>
            <main className={styles.mainContent}>
                {children}
            </main>
        </div>
    );
}
