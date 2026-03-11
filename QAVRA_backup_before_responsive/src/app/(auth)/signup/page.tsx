'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Wrench, ChevronRight, ChevronLeft, Upload, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { localStore } from '@/lib/localStore';

const SKILLS = ['Electrician', 'Plumber', 'Cook', 'Driver', 'Daily Helper', 'Security Guard', 'Senior Care', 'Grocery Runner', 'Local Freelancer'];
const CITIES = ['Indore', 'Bhopal', 'Jabalpur', 'Ujjain', 'Gwalior', 'Rewa', 'Sagar', 'Satna', 'Ratlam', 'Dewas'];

export default function SignupPage() {
    const { signup } = useAuth();
    const router = useRouter();
    const [role, setRole] = useState<'customer' | 'provider' | null>(null);
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);

    // Common fields
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [city, setCity] = useState('Indore');
    const [address, setAddress] = useState('');

    // Provider fields
    const [skills, setSkills] = useState<string[]>([]);
    const [aadhaar, setAadhaar] = useState('');
    const [police, setPolice] = useState('');
    const [bank, setBank] = useState('');
    const [ifsc, setIfsc] = useState('');

    // OTP simulation
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);

    const sendOtp = () => {
        if (!phone || phone.length < 10) { toast.error('Enter a valid 10-digit phone number'); return; }
        setOtpSent(true);
        toast.success('OTP sent! Use: 1234 (demo)');
    };

    const verifyOtp = () => {
        if (otp === '1234') { setOtpVerified(true); toast.success('Phone verified!'); }
        else toast.error('Invalid OTP. Use 1234 for demo.');
    };

    const handleCustomerSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otpVerified) { toast.error('Please verify your phone first'); return; }
        if (!name) { toast.error('Enter your name'); return; }
        setLoading(true);
        const res = await signup({ name, phone, email: email || undefined, role: 'customer', city, address, password: '' });
        setLoading(false);
        if (!res.success) { toast.error(res.error!); return; }
        toast.success('Account created! Welcome to QAVRA 🎉');
        router.push('/customer/dashboard');
    };

    const handleProviderSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otpVerified) { toast.error('Verify phone first'); return; }
        if (skills.length === 0) { toast.error('Select at least one skill'); return; }
        setLoading(true);
        const res = await signup({ name, phone, email: email || undefined, role: 'provider', city, address, password: '' });
        setLoading(false);
        if (!res.success) { toast.error(res.error!); return; }
        // Create provider record
        const user = localStore.users.getByPhone(phone);
        if (user) {
            localStore.providers.create({
                userId: user.id, name, phone, email: email || undefined, skillCategories: skills,
                aadhaarStatus: 'pending', selfieStatus: 'pending', bankStatus: 'pending', policeVerificationStatus: 'pending',
                overallStatus: 'pending', rating: 0, totalJobs: 0, earnings: 0, city, isAvailable: false,
            });
        }
        toast.success('Application submitted! Admin will review within 24 hours.');
        router.push('/provider/dashboard');
    };

    if (!role) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.1), transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ width: '100%', maxWidth: 560, animation: 'slideUp 0.3s forwards' }}>
                    <div style={{ textAlign: 'center', marginBottom: 40 }}>
                        <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg, #F59E0B, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>Q</div>
                            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.5rem', color: 'var(--text-primary)' }}>QAVRA</div>
                        </Link>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: 16, color: 'var(--text-primary)' }}>Join QAVRA</h1>
                        <p style={{ color: 'var(--text-secondary)', marginTop: 6 }}>How would you like to use the platform?</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        {[
                            { role: 'customer', icon: <User size={32} />, title: 'As a Customer', desc: 'Book trusted local service professionals near you', color: '#F59E0B' },
                            { role: 'provider', icon: <Wrench size={32} />, title: 'As a Provider', desc: 'Offer your skills and earn money on your schedule', color: '#06B6D4' },
                        ].map(opt => (
                            <button key={opt.role} onClick={() => setRole(opt.role as any)} style={{
                                background: 'var(--bg-card)', border: '2px solid var(--bg-border)',
                                borderRadius: 20, padding: 32, cursor: 'pointer', textAlign: 'center',
                                transition: 'all 0.25s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                                fontFamily: 'inherit',
                            }}
                                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = opt.color; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--bg-border)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
                            >
                                <div style={{ color: opt.color }}>{opt.icon}</div>
                                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>{opt.title}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{opt.desc}</div>
                            </button>
                        ))}
                    </div>
                    <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        Already have an account? <Link href="/login" style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>Sign in</Link>
                    </p>
                </div>
            </div>
        );
    }

    // Customer Registration
    if (role === 'customer') {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.08), transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ width: '100%', maxWidth: 480, animation: 'slideUp 0.3s forwards' }}>
                    <button onClick={() => setRole(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 24, fontSize: '0.875rem', fontFamily: 'inherit' }}>
                        <ChevronLeft size={16} /> Back
                    </button>
                    <div className="card" style={{ padding: 32 }}>
                        <div style={{ textAlign: 'center', marginBottom: 28 }}>
                            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: '#F59E0B' }}><User size={24} /></div>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)' }}>Customer Registration</h2>
                        </div>
                        <form onSubmit={handleCustomerSignup} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div className="input-group">
                                <label className="input-label">Full Name *</label>
                                <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Phone Number *</label>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <input className="input" style={{ flex: 1 }} value={phone} onChange={e => setPhone(e.target.value)} placeholder="10-digit mobile" type="tel" maxLength={10} />
                                    {!otpSent ? (
                                        <button type="button" className="btn btn-secondary" onClick={sendOtp}>Send OTP</button>
                                    ) : !otpVerified ? (
                                        <button type="button" className="btn btn-accent btn-sm" style={{ whiteSpace: 'nowrap' }} onClick={verifyOtp}>Verify</button>
                                    ) : (
                                        <div className="badge badge-success" style={{ padding: '0 12px' }}><Check size={12} /> Verified</div>
                                    )}
                                </div>
                                {otpSent && !otpVerified && (
                                    <input className="input" style={{ marginTop: 8 }} value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter OTP (demo: 1234)" maxLength={4} />
                                )}
                            </div>
                            <div className="input-group">
                                <label className="input-label">Email (optional)</label>
                                <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">City</label>
                                <select className="input" value={city} onChange={e => setCity(e.target.value)}>
                                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Address</label>
                                <input className="input" value={address} onChange={e => setAddress(e.target.value)} placeholder="Your address" />
                            </div>
                            <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={loading || !otpVerified} style={{ marginTop: 8 }}>
                                {loading ? <div className="spinner" /> : <>Create Account <ChevronRight size={16} /></>}
                            </button>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.5 }}>
                                By signing up you agree to QAVRA's <Link href="/legal" style={{ color: 'var(--brand-primary)' }}>Terms of Service</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    // Provider Registration
    const provSteps = ['Basic Info', 'Skill & City', 'Documents', 'Review'];
    return (
        <div style={{ minHeight: '100vh', padding: '80px 24px 40px', position: 'relative' }}>
            <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(6,182,212,0.08), transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ maxWidth: 600, margin: '0 auto' }}>
                <button onClick={() => setRole(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 24, fontFamily: 'inherit', fontSize: '0.875rem' }}>
                    <ChevronLeft size={16} /> Back
                </button>
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.6rem', fontWeight: 700, color: 'var(--text-primary)' }}>Provider Registration</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: '0.875rem' }}>Complete verification to start receiving jobs</p>
                </div>

                {/* Step wizard */}
                <div className="step-wizard" style={{ marginBottom: 32 }}>
                    {provSteps.map((s, i) => (
                        <div key={i} className="step-item">
                            <div className={`step-circle${i === step ? ' active' : i < step ? ' done' : ''}`}>
                                {i < step ? <Check size={14} /> : i + 1}
                            </div>
                            {i < provSteps.length - 1 && <div className={`step-line${i < step ? ' done' : ''}`} />}
                        </div>
                    ))}
                </div>

                <div className="card" style={{ padding: 32 }}>
                    {step === 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <h3 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Basic Information</h3>
                            <div className="input-group">
                                <label className="input-label">Full Name *</label>
                                <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Phone Number *</label>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <input className="input" style={{ flex: 1 }} value={phone} onChange={e => setPhone(e.target.value)} placeholder="10-digit mobile" maxLength={10} />
                                    {!otpSent ? <button type="button" className="btn btn-secondary" onClick={sendOtp}>Send OTP</button>
                                        : !otpVerified ? <button type="button" className="btn btn-accent btn-sm" style={{ whiteSpace: 'nowrap' }} onClick={verifyOtp}>Verify</button>
                                            : <div className="badge badge-success" style={{ padding: '0 12px' }}><Check size={12} /> OK</div>}
                                </div>
                                {otpSent && !otpVerified && <input className="input" style={{ marginTop: 8 }} value={otp} onChange={e => setOtp(e.target.value)} placeholder="OTP (demo: 1234)" />}
                            </div>
                            <div className="input-group">
                                <label className="input-label">Email (optional)</label>
                                <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" />
                            </div>
                            <button className="btn btn-primary btn-full" disabled={!name || !otpVerified} onClick={() => setStep(1)}>
                                Continue <ChevronRight size={16} />
                            </button>
                        </div>
                    )}

                    {step === 1 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <h3 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Skill Categories & City</h3>
                            <div className="input-group">
                                <label className="input-label">Select Your Skills *</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                                    {SKILLS.map(s => (
                                        <button key={s} type="button" onClick={() => setSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}
                                            style={{ padding: '6px 14px', borderRadius: 20, border: `2px solid ${skills.includes(s) ? '#F59E0B' : 'var(--bg-border)'}`, background: skills.includes(s) ? 'rgba(245,158,11,0.12)' : 'var(--bg-surface)', color: skills.includes(s) ? '#F59E0B' : 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}>
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="input-group">
                                <label className="input-label">City *</label>
                                <select className="input" value={city} onChange={e => setCity(e.target.value)}>
                                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Address</label>
                                <input className="input" value={address} onChange={e => setAddress(e.target.value)} placeholder="Your work area / address" />
                            </div>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <button className="btn btn-secondary" onClick={() => setStep(0)}>Back</button>
                                <button className="btn btn-primary btn-full" disabled={skills.length === 0} onClick={() => setStep(2)}>
                                    Continue <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <h3 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Verification Documents</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>All documents are encrypted and securely stored. Your privacy is protected.</p>
                            {[
                                { label: 'Aadhaar Number *', value: aadhaar, set: setAadhaar, ph: 'XXXX-XXXX-XXXX' },
                                { label: 'Bank Account Number *', value: bank, set: setBank, ph: 'Account number' },
                                { label: 'IFSC Code *', value: ifsc, set: setIfsc, ph: 'e.g. SBIN0001234' },
                                { label: 'Police Verification Cert No. *', value: police, set: setPolice, ph: 'Certificate number' },
                            ].map(f => (
                                <div key={f.label} className="input-group">
                                    <label className="input-label">{f.label}</label>
                                    <input className="input" value={f.value} onChange={e => f.set(e.target.value)} placeholder={f.ph} />
                                </div>
                            ))}
                            <div className="escrow-banner">
                                <Upload size={20} style={{ color: 'var(--color-info)', flexShrink: 0 }} />
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                    In the full app, you would upload scanned copies of documents here. For now, enter the document numbers above.
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <button className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
                                <button className="btn btn-primary btn-full" disabled={!aadhaar || !bank || !ifsc || !police} onClick={() => setStep(3)}>
                                    Continue <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <form onSubmit={handleProviderSignup} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <h3 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Review & Submit</h3>
                            {[
                                ['Name', name], ['Phone', phone], ['City', city], ['Skills', skills.join(', ')],
                            ].map(([k, v]) => (
                                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', padding: '8px 0', borderBottom: '1px solid var(--bg-border)' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                                    <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{v}</span>
                                </div>
                            ))}
                            <div className="escrow-banner" style={{ marginTop: 8 }}>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                    <strong style={{ color: 'var(--color-success)' }}>⏳ Pending Verification</strong> — An admin will review your documents within 24 hours. You will receive a notification once approved.
                                </div>
                            </div>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.5 }}>
                                By submitting you agree to QAVRA's <Link href="/legal" style={{ color: 'var(--brand-primary)' }}>Terms & Conditions</Link>
                            </p>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <button type="button" className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
                                <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                                    {loading ? <div className="spinner" /> : <>Submit Application <Check size={16} /></>}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
