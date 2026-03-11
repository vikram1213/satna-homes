'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { localStore, Booking, Payment } from '@/lib/localStore';
import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/layout/Sidebar';
import { Shield, CheckCircle, Clock, Star, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const STATUS_STEPS = ['pending', 'accepted', 'in_progress', 'completed'];
const STATUS_LABELS: Record<string, string> = {
    pending: 'Finding Provider', accepted: 'Provider Accepted', in_progress: 'Work In Progress', completed: 'Completed',
};

export default function BookingDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const router = useRouter();
    const [booking, setBooking] = useState<Booking | null>(null);
    const [payment, setPayment] = useState<Payment | null>(null);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [reviewed, setReviewed] = useState(false);

    const reload = () => {
        const b = localStore.bookings.getById(id);
        setBooking(b || null);
        if (b) setPayment(localStore.payments.getByBooking(b.id) || null);
    };

    useEffect(() => { reload(); }, [id]);

    const handleConfirmComplete = () => {
        if (!booking) return;
        localStore.bookings.update(booking.id, { status: 'completed', paymentStatus: 'released' });
        if (payment) localStore.payments.update(payment.id, { escrowStatus: 'released', payoutStatus: 'paid' });
        reload();
        toast.success('Job confirmed complete! Payment released to provider.');
    };

    const handleReview = () => {
        if (!booking || !user || reviewed) return;
        localStore.reviews.create({
            customerId: user.id, customerName: user.name,
            providerId: booking.providerId!, bookingId: booking.id,
            rating, comment,
        });
        setReviewed(true);
        toast.success('Review submitted!');
    };

    if (!booking) return (
        <div className="layout-with-sidebar">
            <Sidebar role="customer" />
            <main className="main-content"><div className="content-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner spinner-lg" /></div></main>
        </div>
    );

    const statusIdx = STATUS_STEPS.indexOf(booking.status);

    return (
        <div className="layout-with-sidebar">
            <Sidebar role="customer" />
            <main className="main-content">
                <div className="content-area">
                    <Link href="/customer/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 24, textDecoration: 'none' }}>
                        <ArrowLeft size={14} /> Back to Dashboard
                    </Link>

                    <h1 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 24 }}>
                        Booking #{booking.id.slice(-6).toUpperCase()}
                    </h1>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start' }}>
                        <div>
                            {/* Status tracker */}
                            <div className="card" style={{ marginBottom: 16 }}>
                                <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>Job Status</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                                    {STATUS_STEPS.filter(s => s !== 'cancelled').map((s, i) => {
                                        const done = i <= statusIdx;
                                        const current = i === statusIdx;
                                        return (
                                            <div key={s} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, paddingBottom: i < STATUS_STEPS.length - 2 ? 20 : 0, position: 'relative' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                                                    <div style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: done ? 'var(--color-success)' : 'var(--bg-border)', color: done ? 'white' : 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700 }}>
                                                        {done && !current ? '✓' : i + 1}
                                                    </div>
                                                    {i < STATUS_STEPS.length - 2 && <div style={{ width: 2, flex: 1, minHeight: 20, background: done ? 'var(--color-success)' : 'var(--bg-border)', margin: '4px 0' }} />}
                                                </div>
                                                <div style={{ paddingBottom: 4 }}>
                                                    <div style={{ fontWeight: 600, color: done ? 'var(--text-primary)' : 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                                                        {STATUS_LABELS[s]}
                                                        {current && booking.status !== 'completed' && <div className="badge badge-info animate-pulse">Current</div>}
                                                    </div>
                                                    {s === 'accepted' && booking.otp && (
                                                        <div style={{ marginTop: 6, padding: '6px 12px', background: 'rgba(245,158,11,0.1)', borderRadius: 8, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                                                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Job Start OTP:</span>
                                                            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-primary)', letterSpacing: '0.15em' }}>{booking.otp}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {booking.status === 'in_progress' && (
                                    <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--bg-border)' }}>
                                        <button className="btn btn-success btn-full" onClick={handleConfirmComplete}>
                                            <CheckCircle size={16} /> Confirm Job Complete & Release Payment
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Photos */}
                            {(booking.beforePhoto || booking.afterPhoto) && (
                                <div className="card" style={{ marginBottom: 16 }}>
                                    <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>Job Photos</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                        {booking.beforePhoto && <div><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>BEFORE</div><div style={{ background: 'var(--bg-surface)', borderRadius: 10, padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>📷 Before</div></div>}
                                        {booking.afterPhoto && <div><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>AFTER</div><div style={{ background: 'var(--bg-surface)', borderRadius: 10, padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>📷 After</div></div>}
                                    </div>
                                </div>
                            )}

                            {/* Review */}
                            {booking.status === 'completed' && booking.providerId && !reviewed && (
                                <div className="card">
                                    <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>Leave a Review</h3>
                                    <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
                                        {[1, 2, 3, 4, 5].map(n => (
                                            <Star key={n} size={28} fill={n <= rating ? '#F59E0B' : 'none'} style={{ color: n <= rating ? '#F59E0B' : 'var(--bg-border)', cursor: 'pointer' }} onClick={() => setRating(n)} />
                                        ))}
                                    </div>
                                    <textarea className="input" style={{ minHeight: 80, resize: 'vertical', marginBottom: 12 }} value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your experience..." />
                                    <button className="btn btn-primary" onClick={handleReview} disabled={!comment}>Submit Review</button>
                                </div>
                            )}
                            {reviewed && <div className="card"><div style={{ textAlign: 'center', color: 'var(--color-success)', padding: '20px 0' }}><CheckCircle size={24} style={{ margin: '0 auto 8px' }} /><div style={{ fontWeight: 600 }}>Review submitted, thanks!</div></div></div>}
                        </div>

                        {/* Booking info card */}
                        <div>
                            <div className="card" style={{ marginBottom: 16 }}>
                                <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>Booking Details</h3>
                                {[
                                    ['Service', booking.serviceType], ['Provider', booking.providerName || 'Matching...'],
                                    ['Date', booking.scheduledDate], ['Time', booking.timeSlot],
                                    ['Address', booking.address ?? '—'],
                                ].map(([k, v]) => (
                                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--bg-border)', fontSize: '0.82rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                                        <span style={{ fontWeight: 500, color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>{v}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="card">
                                <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>Payment</h3>
                                {payment && (
                                    <>
                                        {[
                                            ['Total', `₹${payment.amount}`], ['Platform Fee (10%)', `₹${payment.platformFee}`],
                                            ['Provider Payout', `₹${payment.providerPayout}`], ['Method', payment.paymentMethod.toUpperCase()],
                                        ].map(([k, v]) => (
                                            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--bg-border)', fontSize: '0.82rem' }}>
                                                <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                                                <span style={{ fontWeight: k === 'Total' ? 700 : 500, color: 'var(--text-primary)' }}>{v}</span>
                                            </div>
                                        ))}
                                        <div style={{ marginTop: 12 }}>
                                            <div className={`badge ${payment.escrowStatus === 'released' ? 'badge-success' : 'badge-warning'}`} style={{ display: 'inline-flex' }}>
                                                <Shield size={10} /> Escrow: {payment.escrowStatus}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
