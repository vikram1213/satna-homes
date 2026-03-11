'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import { localStore, FraudLog } from '@/lib/localStore';
import { AlertTriangle, CheckCircle, Shield, Search } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminFraudPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [logs, setLogs] = useState<FraudLog[]>([]);
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('all');

    const reload = () => setLogs(localStore.fraudLogs.getAll().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    useEffect(() => { if (!loading && (!user || user.role !== 'admin')) router.push('/login'); }, [user, loading, router]);
    useEffect(() => { if (user) reload(); }, [user]);

    const update = (id: string, action: FraudLog['actionTaken'], label: string) => {
        localStore.fraudLogs.update(id, { actionTaken: action });
        reload(); toast.success(`Action: ${label}`);
    };

    const filtered = logs.filter(l => {
        const qOk = !query || l.userName.toLowerCase().includes(query.toLowerCase()) || l.fraudType.toLowerCase().includes(query.toLowerCase());
        const fOk = filter === 'all' || l.severity === filter || l.actionTaken === filter;
        return qOk && fOk;
    });

    const severityBadge = { low: 'badge-info', medium: 'badge-warning', high: 'badge-danger' };
    const actionBadge: Record<string, string> = { flagged: 'badge-warning', suspended: 'badge-danger', blacklisted: 'badge-danger', cleared: 'badge-success' };

    if (loading || !user) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><div className="spinner spinner-lg" /></div>;

    return (
        <div className="layout-with-sidebar">
            <Sidebar role="admin" />
            <main className="main-content">
                <div className="content-area">
                    <div style={{ marginBottom: 24 }}>
                        <h1 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>AI Fraud Detection Logs</h1>
                        <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Automatically flagged suspicious activities</p>
                    </div>

                    {/* Info banner */}
                    <div className="escrow-banner" style={{ marginBottom: 24, background: 'rgba(239,68,68,0.06)', borderColor: 'rgba(239,68,68,0.2)' }}>
                        <AlertTriangle size={18} style={{ color: '#EF4444', flexShrink: 0 }} />
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                            The AI engine analyzes repeated cancellations, payment anomalies, location mismatches, and suspicious account patterns. Auto-flagged entries appear here for admin review.
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
                        <div className="search-bar" style={{ flex: 1 }}>
                            <Search size={16} style={{ color: 'var(--text-muted)' }} />
                            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search fraud logs..." />
                        </div>
                        <select className="input" style={{ width: 160 }} value={filter} onChange={e => setFilter(e.target.value)}>
                            <option value="all">All</option>
                            <option value="high">High Severity</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                            <option value="flagged">Flagged</option>
                            <option value="cleared">Cleared</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {filtered.map(log => (
                            <div key={log.id} className="card card-sm" style={{ borderLeft: `3px solid ${log.severity === 'high' ? '#EF4444' : log.severity === 'medium' ? '#F59E0B' : '#06B6D4'}` }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: 10, background: log.severity === 'high' ? 'rgba(239,68,68,0.1)' : log.severity === 'medium' ? 'rgba(245,158,11,0.1)' : 'rgba(6,182,212,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <AlertTriangle size={18} style={{ color: log.severity === 'high' ? '#EF4444' : log.severity === 'medium' ? '#F59E0B' : '#06B6D4' }} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                            <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{log.fraudType}</span>
                                            <div className={`badge ${severityBadge[log.severity]}`}>{log.severity}</div>
                                            <div className={`badge ${actionBadge[log.actionTaken]}`}>{log.actionTaken}</div>
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                                            User: <strong style={{ color: 'var(--text-secondary)' }}>{log.userName}</strong> • {new Date(log.createdAt).toLocaleString()}
                                        </div>
                                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{log.description}</div>
                                    </div>
                                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                                        {log.actionTaken === 'flagged' && (
                                            <>
                                                <button className="btn btn-sm btn-danger" onClick={() => update(log.id, 'suspended', 'User Suspended')}>Suspend</button>
                                                <button className="btn btn-sm btn-success" onClick={() => update(log.id, 'cleared', 'Cleared')}><CheckCircle size={12} /></button>
                                            </>
                                        )}
                                        {log.actionTaken === 'suspended' && (
                                            <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444', border: 'none', borderRadius: 6, fontSize: '0.72rem', padding: '4px 8px', cursor: 'pointer', fontFamily: 'inherit' }} onClick={() => update(log.id, 'blacklisted', 'Blacklisted')}>
                                                <Shield size={10} /> Blacklist
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {filtered.length === 0 && (
                            <div className="card empty-state">
                                <div className="empty-icon">🛡️</div>
                                <p style={{ color: 'var(--text-muted)' }}>No fraud logs found. The platform is safe!</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
