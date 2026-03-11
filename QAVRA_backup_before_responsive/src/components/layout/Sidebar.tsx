'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import {
    LayoutDashboard, Users, UserCheck, CalendarDays, AlertTriangle,
    TrendingUp, LogOut, Shield, ChevronRight, Wrench, Star, Wallet,
    Briefcase, MapPin, Settings
} from 'lucide-react';

interface NavItem { href: string; label: string; icon: React.ReactNode; }

const adminNav: NavItem[] = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { href: '/admin/users', label: 'Users', icon: <Users size={18} /> },
    { href: '/admin/providers', label: 'Providers', icon: <UserCheck size={18} /> },
    { href: '/admin/bookings', label: 'Bookings', icon: <CalendarDays size={18} /> },
    { href: '/admin/fraud', label: 'Fraud Logs', icon: <AlertTriangle size={18} /> },
    { href: '/admin/revenue', label: 'Revenue', icon: <TrendingUp size={18} /> },
];

const customerNav: NavItem[] = [
    { href: '/customer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { href: '/customer/book', label: 'Book Service', icon: <Briefcase size={18} /> },
    { href: '/customer/bookings', label: 'My Bookings', icon: <CalendarDays size={18} /> },
];

const providerNav: NavItem[] = [
    { href: '/provider/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { href: '/provider/jobs', label: 'Jobs', icon: <Briefcase size={18} /> },
    { href: '/provider/earnings', label: 'Earnings', icon: <Wallet size={18} /> },
    { href: '/provider/profile', label: 'Profile', icon: <Settings size={18} /> },
];

function Logo() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: '1rem', color: '#fff', flexShrink: 0,
            }}>Q</div>
            <div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>QAVRA</div>
                <div style={{ fontSize: '0.58rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Trusted Services</div>
            </div>
        </div>
    );
}

export default function Sidebar({ role }: { role: 'admin' | 'customer' | 'provider' }) {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const router = useRouter();

    const nav = role === 'admin' ? adminNav : role === 'provider' ? providerNav : customerNav;
    const roleLabel = { admin: 'Admin Panel', customer: 'Customer', provider: 'Provider' }[role];
    const RoleIcon = { admin: Shield, customer: Users, provider: Wrench }[role];

    const handleLogout = () => { logout(); router.push('/'); };

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Link href="/" style={{ textDecoration: 'none' }}><Logo /></Link>
                <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-success)', animation: 'pulse 2s infinite' }} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{roleLabel}</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">Navigation</div>
                {nav.map(item => (
                    <Link key={item.href} href={item.href} className={`nav-item${pathname === item.href || pathname.startsWith(item.href + '/') ? ' active' : ''}`}>
                        {item.icon}
                        <span style={{ flex: 1 }}>{item.label}</span>
                        {(pathname === item.href || pathname.startsWith(item.href + '/')) && <ChevronRight size={14} />}
                    </Link>
                ))}
            </nav>

            <div style={{ padding: 16, borderTop: '1px solid var(--bg-border)' }}>
                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                        <div className="avatar avatar-sm" style={{ flexShrink: 0 }}>
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.phone}</div>
                        </div>
                    </div>
                )}
                <button className="btn btn-secondary btn-full" style={{ gap: 8, fontSize: '0.8rem' }} onClick={handleLogout}>
                    <LogOut size={14} /> Logout
                </button>
            </div>
        </aside>
    );
}
