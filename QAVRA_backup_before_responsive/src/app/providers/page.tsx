'use client';
import { useEffect, useState } from 'react';
import { localStore, Provider } from '@/lib/localStore';
import PublicHeader from '@/components/layout/PublicHeader';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MapPin, Star, CheckCircle, Filter, Search } from 'lucide-react';
import { Suspense } from 'react';

const CATEGORIES = ['All', 'Electrician', 'Plumber', 'Cook', 'Driver', 'Daily Helper', 'Security Guard', 'Senior Care', 'Grocery Runner'];
const CITIES = ['All Cities', 'Indore', 'Bhopal', 'Jabalpur', 'Ujjain', 'Gwalior'];

function ProvidersList() {
    const params = useSearchParams();
    const [providers, setProviders] = useState<Provider[]>([]);
    const [category, setCategory] = useState(params.get('category') || 'All');
    const [city, setCity] = useState('All Cities');
    const [query, setQuery] = useState(params.get('q') || '');

    useEffect(() => {
        localStore.seed();
        const all = localStore.providers.getAll().filter(p => p.overallStatus === 'approved');
        setProviders(all);
    }, []);

    const filtered = providers.filter(p => {
        const catOk = category === 'All' || p.skillCategories.includes(category);
        const cityOk = city === 'All Cities' || p.city === city;
        const qOk = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.skillCategories.some(s => s.toLowerCase().includes(query.toLowerCase()));
        return catOk && cityOk && qOk;
    });

    const stars = (r: number) => Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ color: i < Math.round(r) ? '#F59E0B' : 'var(--bg-border)', fontSize: '0.75rem' }}>★</span>
    ));

    return (
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            {/* Filters sidebar */}
            <div style={{ width: 220, flexShrink: 0 }}>
                <div className="card card-sm" style={{ marginBottom: 16 }}>
                    <h3 style={{ fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)', fontSize: '0.875rem' }}>Category</h3>
                    {CATEGORIES.map(cat => (
                        <button key={cat} onClick={() => setCategory(cat)} style={{
                            display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', borderRadius: 8,
                            background: category === cat ? 'rgba(245,158,11,0.12)' : 'none', color: category === cat ? 'var(--brand-primary)' : 'var(--text-secondary)',
                            border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: category === cat ? 600 : 400, marginBottom: 2,
                        }}>{cat}</button>
                    ))}
                </div>
                <div className="card card-sm">
                    <h3 style={{ fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)', fontSize: '0.875rem' }}>City</h3>
                    {CITIES.map(c => (
                        <button key={c} onClick={() => setCity(c)} style={{
                            display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', borderRadius: 8,
                            background: city === c ? 'rgba(6,182,212,0.12)' : 'none', color: city === c ? 'var(--brand-accent)' : 'var(--text-secondary)',
                            border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: city === c ? 600 : 400, marginBottom: 2,
                        }}>{c}</button>
                    ))}
                </div>
            </div>

            {/* Main listing */}
            <div style={{ flex: 1 }}>
                <div className="search-bar" style={{ marginBottom: 24 }}>
                    <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search providers..." />
                </div>
                <div style={{ marginBottom: 16, color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    {filtered.length} provider{filtered.length !== 1 ? 's' : ''} found
                </div>
                {filtered.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🔍</div>
                        <p style={{ color: 'var(--text-muted)' }}>No providers found. Try different filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-3" style={{ gap: 16 }}>
                        {filtered.map(p => (
                            <Link key={p.id} href={`/providers/${p.id}`} style={{ textDecoration: 'none' }}>
                                <div className="provider-card">
                                    <div style={{ padding: '20px 20px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(135deg, var(--bg-card), var(--bg-surface))' }}>
                                        <div className="avatar avatar-lg" style={{ marginBottom: 10 }}>{p.name.charAt(0)}</div>
                                        <div className="badge badge-success" style={{ fontSize: '0.6rem' }}><CheckCircle size={8} /> Verified</div>
                                    </div>
                                    <div className="provider-card-body">
                                        <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem', marginBottom: 3 }}>{p.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>{p.skillCategories.join(', ')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                                            {stars(p.rating)}
                                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{p.rating || 'New'}</span>
                                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>({p.totalJobs} jobs)</span>
                                        </div>
                                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <MapPin size={10} /> {p.city}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ProvidersPage() {
    return (
        <>
            <PublicHeader />
            <div style={{ paddingTop: 80 }}>
                <div className="container" style={{ padding: '40px 24px' }}>
                    <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Find a Provider</h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Browse verified service professionals in your city</p>
                    <Suspense fallback={<div className="spinner spinner-lg" style={{ margin: '40px auto' }} />}>
                        <ProvidersList />
                    </Suspense>
                </div>
            </div>
        </>
    );
}
