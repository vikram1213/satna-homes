'use client';
import PublicHeader from '@/components/layout/PublicHeader';
import { Shield, Lock, UserX, Scale, FileText } from 'lucide-react';

const SECTIONS = [
    {
        icon: <FileText size={20} />,
        title: '1. Platform Intermediary Disclaimer',
        content: `QAVRA Technologies Pvt. Ltd. ("QAVRA", "we", "us") operates as a technology intermediary platform that connects customers with independent service providers. QAVRA does not employ service providers or guarantee the quality, safety, or outcomes of any services. Service providers are independent contractors and not employees or agents of QAVRA.`,
    },
    {
        icon: <UserX size={20} />,
        title: '2. User Eligibility & Account Responsibility',
        content: `Users must be 18 years or older to use QAVRA. You are responsible for maintaining the confidentiality of your account credentials. Any activity on your account is your responsibility. QAVRA reserves the right to suspend or terminate accounts that violate these terms.`,
    },
    {
        icon: <Lock size={20} />,
        title: '3. Payment & Escrow Policy',
        content: `Payments made through QAVRA are held in a secure escrow account until the customer confirms job completion. The platform retains a 10% commission. Provider payouts are processed within 24 hours of job completion confirmation. Refunds are subject to QAVRA's dispute resolution policy.`,
    },
    {
        icon: <Shield size={20} />,
        title: '4. Fraud Prevention & Safety',
        content: `QAVRA employs AI-based fraud detection systems. Phone numbers are masked and all communication must happen through the in-app system. OTP-based job start and photo proof verification are mandatory. Accounts engaging in fraudulent activity will be permanently banned and reported to authorities.`,
    },
    {
        icon: <Scale size={20} />,
        title: '5. Dispute Resolution',
        content: `In case of a dispute, both parties must submit their claim through the QAVRA app within 48 hours of the job completion date. QAVRA will review the dispute and make a final decision within 5 business days. The decision of QAVRA's dispute committee is final and binding.`,
    },
    {
        icon: <FileText size={20} />,
        title: '6. Privacy Policy',
        content: `We collect and process personal data (name, phone, Aadhaar, bank details) for verification and service delivery purposes only. Sensitive data is encrypted using industry-standard AES-256 encryption. We do not sell or share personal data with third parties except as required by law. You may request data deletion by contacting privacy@qavra.com.`,
    },
    {
        icon: <FileText size={20} />,
        title: '7. Liability Limitation',
        content: `QAVRA's liability is limited to the platform commission amount collected for the disputed booking. QAVRA is not liable for property damage, personal injury, or other losses arising from services provided by independent contractors on the platform. Users avail services entirely at their own risk beyond the scope of QAVRA's verification procedures.`,
    },
];

export default function LegalPage() {
    return (
        <>
            <PublicHeader />
            <div style={{ paddingTop: 80 }}>
                <div className="container" style={{ padding: '60px 24px', maxWidth: 820 }}>
                    <div style={{ textAlign: 'center', marginBottom: 56 }}>
                        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#F59E0B' }}>
                            <Scale size={28} />
                        </div>
                        <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 10 }}>Legal & Policies</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Last updated: March 2026 • By using QAVRA you agree to all terms below.</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {SECTIONS.map((section, i) => (
                            <div key={i} className="card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,158,11,0.1)', color: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        {section.icon}
                                    </div>
                                    <h2 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>{section.title}</h2>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.875rem' }}>{section.content}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 40, textAlign: 'center', padding: 24, background: 'rgba(245,158,11,0.06)', borderRadius: 16, border: '1px solid rgba(245,158,11,0.2)' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                            For legal inquiries, contact: <strong style={{ color: 'var(--brand-primary)' }}>legal@qavra.com</strong><br />
                            QAVRA Technologies Pvt. Ltd., India
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
