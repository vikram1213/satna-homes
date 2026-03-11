'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import {
    Sun, Moon, LogOut, LayoutDashboard, ChevronDown,
    Zap, Wrench, Menu, X
} from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
    { href: '/services', label: 'Services' },
    { href: '/providers', label: 'Find Providers' },
    { href: '/legal', label: 'Legal' },
];

export default function PublicHeader() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState('light');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('qavra_theme') || 'light';
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const toggleTheme = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('qavra_theme', next);
    };

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const getDashboardLink = () => {
        if (!user) return '/login';
        if (user.role === 'admin') return '/admin/dashboard';
        if (user.role === 'provider') return '/provider/dashboard';
        return '/customer/dashboard';
    };

    return (
        <header style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
            height: 64, display: 'flex', alignItems: 'center',
            padding: '0 0',
            background: scrolled ? 'var(--bg-surface)' : 'transparent',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            borderBottom: scrolled ? '1px solid var(--bg-border)' : '1px solid transparent',
            boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
            transition: 'all 0.2s ease',
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 1280, margin: '0 auto', padding: '0 28px' }}>

                {/* Logo */}
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                    <div style={{
                        width: 34, height: 34, borderRadius: 9,
                        background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.95rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.5px',
                    }}>Q</div>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>QAVRA</span>
                </Link>

                {/* Nav links (desktop) */}
                <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {NAV_LINKS.map(link => (
                        <Link key={link.href} href={link.href} style={{
                            padding: '7px 14px', borderRadius: 8,
                            color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500,
                            transition: 'color 0.15s, background 0.15s',
                        }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-base)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {/* Theme toggle */}
                    <button
                        onClick={toggleTheme}
                        title="Toggle theme"
                        style={{
                            width: 36, height: 36, borderRadius: 8, border: '1.5px solid var(--bg-border)',
                            background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--brand-primary)'; (e.currentTarget as HTMLElement).style.color = 'var(--brand-primary)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--bg-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
                    >
                        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                    </button>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Link href={getDashboardLink()} style={{
                                display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
                                background: 'var(--bg-card)', border: '1.5px solid var(--bg-border)',
                                borderRadius: 9, fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)',
                                textDecoration: 'none', transition: 'all 0.15s',
                            }}
                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--brand-primary)'; (e.currentTarget as HTMLElement).style.color = 'var(--brand-primary)'; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--bg-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
                            >
                                <LayoutDashboard size={13} /> Dashboard
                            </Link>
                            <button onClick={handleLogout} style={{
                                display: 'flex', alignItems: 'center', gap: 5, padding: '7px 12px',
                                background: 'var(--color-danger-bg)', border: '1px solid rgba(220,38,38,0.15)',
                                borderRadius: 9, fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-danger)',
                                cursor: 'pointer', transition: 'all 0.15s',
                            }}
                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--color-danger)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--color-danger-bg)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-danger)'; }}
                            >
                                <LogOut size={13} /> Sign Out
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Link href="/login" style={{
                                padding: '8px 18px', borderRadius: 9, border: '1.5px solid var(--bg-border)',
                                background: 'transparent', color: 'var(--text-primary)', fontSize: '0.875rem',
                                fontWeight: 600, textDecoration: 'none', transition: 'all 0.15s',
                            }}
                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--brand-primary)'; (e.currentTarget as HTMLElement).style.color = 'var(--brand-primary)'; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--bg-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
                            >Log In</Link>
                            <Link href="/signup" style={{
                                padding: '8px 18px', borderRadius: 9,
                                background: 'var(--brand-primary)', color: '#fff',
                                fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none',
                                boxShadow: '0 2px 8px rgba(37,99,235,0.3)', transition: 'all 0.15s',
                            }}
                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--brand-primary-dark)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(37,99,235,0.45)'; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--brand-primary)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(37,99,235,0.3)'; }}
                            >Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
