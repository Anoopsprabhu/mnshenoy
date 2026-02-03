"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';
import { ContactEnquiry } from '@/types';
import { X, Mail, Calendar, User, MessageSquare } from 'lucide-react';
import Modal from '@/components/ui/Modal';

export default function ContactManagement() {
    const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [selectedEnquiry, setSelectedEnquiry] = useState<ContactEnquiry | null>(null);

    // Modal States
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);
    const [successModalOpen, setSuccessModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    useEffect(() => {
        fetchEnquiries();
    }, [filter]);

    const fetchEnquiries = async () => {
        try {
            const url = filter ? `/api/contact?status=${filter}` : '/api/contact';
            const res = await fetch(url);
            const data = await res.json();
            if (data.success) {
                setEnquiries(data.data);
            }
        } catch (error) {
            console.error('Error fetching enquiries:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: string, status: string) => {
        try {
            const res = await fetch(`/api/contact/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });

            const data = await res.json();

            if (data.success) {
                setMessage({ type: 'success', text: 'Status updated successfully!' });
                if (selectedEnquiry?.id === id) {
                    setSelectedEnquiry({ ...selectedEnquiry, status: status as any });
                }
                fetchEnquiries();
            } else {
                setMessage({ type: 'error', text: data.error || 'Update failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Update failed' });
        }
    };

    const handleDeleteClick = (id: string) => {
        setItemToDelete(id);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            const res = await fetch(`/api/contact/${itemToDelete}`, {
                method: 'DELETE',
            });

            const data = await res.json();

            if (data.success) {
                setDeleteModalOpen(false);
                setModalMessage('Enquiry deleted successfully!');
                setSuccessModalOpen(true);
                setSelectedEnquiry(null);
                fetchEnquiries();
            } else {
                setMessage({ type: 'error', text: data.error || 'Delete failed' });
                setDeleteModalOpen(false);
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Delete failed' });
            setDeleteModalOpen(false);
        }
    };

    const openEnquiry = (enquiry: ContactEnquiry) => {
        setSelectedEnquiry(enquiry);
        if (enquiry.status === 'new') {
            handleStatusChange(enquiry.id, 'read');
        }
    };

    const closeEnquiry = () => {
        setSelectedEnquiry(null);
    };

    return (
        <div style={{ position: 'relative' }}>
            <div className={styles.pageHeader}>
                <h1>Contact Enquiries</h1>
                <p>Manage customer enquiries</p>
            </div>

            {message.text && (
                <div className={`${styles.message} ${styles[message.type]}`}>
                    {message.text}
                </div>
            )}

            <div style={{ marginBottom: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <div>
                    <label style={{ color: '#333', marginRight: '1rem', fontWeight: 500 }}>Filter by status:</label>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        style={{
                            padding: '0.5rem 1rem',
                            background: '#fff',
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            color: '#333',
                        }}
                    >
                        <option value="">All</option>
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="archived">Archived</option>
                    </select>
                </div>
                <p style={{ color: 'var(--burgundy)', fontSize: '0.9rem' }}>
                    Tip: Click on a row to view the full message.
                </p>
            </div>

            {loading ? (
                <div className={styles.loading}>Loading enquiries...</div>
            ) : (
                <div className={styles.table}>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Message Snippet</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enquiries.map((enquiry) => (
                                <tr
                                    key={enquiry.id}
                                    onClick={() => openEnquiry(enquiry)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <td>{enquiry.firstName} {enquiry.lastName}</td>
                                    <td>{enquiry.email}</td>
                                    <td style={{ maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {enquiry.message}
                                    </td>
                                    <td>
                                        <span className={`${styles.statusBadge} ${styles[enquiry.status]}`}>
                                            {enquiry.status}
                                        </span>
                                    </td>
                                    <td>{new Date(enquiry.createdAt).toLocaleDateString()}</td>
                                    <td onClick={(e) => e.stopPropagation()}>
                                        <div className={styles.actionButtons}>
                                            {enquiry.status === 'read' && (
                                                <button
                                                    onClick={() => handleStatusChange(enquiry.id, 'archived')}
                                                    className={`${styles.actionButton} ${styles.primary}`}
                                                >
                                                    Archive
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDeleteClick(enquiry.id)}
                                                className={`${styles.actionButton} ${styles.danger}`}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {!loading && enquiries.length === 0 && (
                <p style={{ color: 'var(--cream-dark)', textAlign: 'center', padding: '2rem' }}>
                    No enquiries found.
                </p>
            )}

            {/* Modal for viewing full message */}
            {selectedEnquiry && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(8px)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '2rem'
                }} onClick={closeEnquiry}>
                    <div style={{
                        background: 'var(--burgundy-dark)',
                        width: '100%',
                        maxWidth: '600px',
                        borderRadius: '20px',
                        border: '1px solid var(--gold)',
                        boxShadow: '0 0 50px rgba(0,0,0,0.5)',
                        overflow: 'hidden'
                    }} onClick={(e) => e.stopPropagation()}>
                        <div style={{
                            padding: '1.5rem',
                            background: 'var(--burgundy)',
                            borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <h2 style={{ color: 'var(--gold)', margin: 0, fontSize: '1.25rem' }}>Enquiry Details</h2>
                            <button onClick={closeEnquiry} style={{ color: 'var(--cream)', opacity: 0.7 }}><X size={24} /></button>
                        </div>
                        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                                        <User size={14} /> Name
                                    </label>
                                    <p style={{ color: 'var(--cream)', margin: 0 }}>{selectedEnquiry.firstName} {selectedEnquiry.lastName}</p>
                                </div>
                                <div>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                                        <Calendar size={14} /> Date
                                    </label>
                                    <p style={{ color: 'var(--cream)', margin: 0 }}>{new Date(selectedEnquiry.createdAt).toLocaleString()}</p>
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                                    <Mail size={14} /> Email
                                </label>
                                <p style={{ color: 'var(--cream)', margin: 0 }}>{selectedEnquiry.email}</p>
                            </div>
                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                                    <MessageSquare size={14} /> Message
                                </label>
                                <div style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '1.5rem',
                                    borderRadius: '12px',
                                    color: 'var(--cream)',
                                    lineHeight: '1.6',
                                    maxHeight: '300px',
                                    overflowY: 'auto'
                                }}>
                                    {selectedEnquiry.message}
                                </div>
                            </div>
                        </div>
                        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                            {selectedEnquiry.status !== 'archived' && (
                                <button
                                    onClick={() => handleStatusChange(selectedEnquiry.id, 'archived')}
                                    className={styles.actionButton}
                                    style={{ background: 'var(--gold)', color: 'var(--burgundy-dark)' }}
                                >
                                    Archive Enquiry
                                </button>
                            )}
                            <button
                                onClick={() => handleDeleteClick(selectedEnquiry.id)}
                                className={styles.deleteButton}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modals */}
            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Confirm Deletion"
                confirmText="Delete"
                onConfirm={confirmDelete}
                isConfirmDestructive
            >
                <p>Are you sure you want to delete this enquiry? This action cannot be undone.</p>
            </Modal>

            <Modal
                isOpen={successModalOpen}
                onClose={() => setSuccessModalOpen(false)}
                title="Success"
                confirmText="OK"
                onConfirm={() => setSuccessModalOpen(false)}
            >
                <p>{modalMessage}</p>
            </Modal>
        </div>
    );
}
