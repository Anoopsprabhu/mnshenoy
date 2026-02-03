"use client";

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import styles from './Modal.module.css';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    confirmText?: string;
    onConfirm?: () => void;
    isConfirmDestructive?: boolean; // For red delete buttons if needed later
}

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    confirmText,
    onConfirm,
}: ModalProps) {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose} // Close on clicking backdrop
                >
                    <motion.div
                        className={styles.modal}
                        initial={{ scale: 0.95, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking content
                    >
                        <div className={styles.header}>
                            <h3 className={styles.title}>{title}</h3>
                            <button onClick={onClose} className={styles.closeButton} aria-label="Close modal">
                                <X size={20} />
                            </button>
                        </div>

                        <div className={styles.content}>
                            {children}
                        </div>

                        <div className={styles.actions}>
                            <button onClick={onClose} className={styles.cancelBtn}>
                                Cancel
                            </button>
                            {confirmText && onConfirm && (
                                <button onClick={onConfirm} className={styles.confirmBtn}>
                                    {confirmText}
                                </button>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
