'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Bell, Globe, Palette, Database, Save, Loader2,
    CheckCircle2, AlertCircle, Mail, Phone, MapPin, Lock,
    RefreshCcw, Clock, Camera, Upload
} from 'lucide-react';

type TabType = 'General' | 'Security' | 'Appearance' | 'Notifications' | 'Backup';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<TabType>('General');
    const [formData, setFormData] = useState<any>({
        schoolName: '',
        schoolEmail: '',
        schoolPhone: '',
        schoolAddress: '',
        logo: '',
        session: '',
        currency: 'USD',
        theme: 'light',
        primaryColor: '#000000',
        passwordPolicy: {
            minLength: 8,
            requireSpecialChar: true
        },
        smtpSettings: {
            host: '',
            port: 587,
            user: '',
            pass: ''
        },
        backupFrequency: 'daily'
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch('/api/settings');
            const data = await res.json();
            if (res.ok && data) {
                setFormData({
                    ...formData,
                    ...data,
                    passwordPolicy: { ...formData.passwordPolicy, ...data.passwordPolicy },
                    smtpSettings: { ...formData.smtpSettings, ...data.smtpSettings }
                });
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formDataUpload = new FormData();
        formDataUpload.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formDataUpload,
            });
            const data = await res.json();
            if (res.ok) {
                setFormData((prev: any) => ({ ...prev, logo: data.url }));
            } else {
                setMessage({ type: 'error', text: data.error || 'Upload failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Upload failed' });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage(null);
        try {
            const res = await fetch('/api/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (res.ok) {
                setMessage({ type: 'success', text: 'Settings updated successfully!' });
                setFormData((prev: any) => ({ ...prev, ...data })); // Sync state with server response
                setTimeout(() => setMessage(null), 3000);
            } else {
                setMessage({ type: 'error', text: data.error || 'Failed to update settings' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        } finally {
            setSubmitting(false);
        }
    };

    const tabs = [
        { name: 'General', icon: Globe, desc: 'School Identity' },
        { name: 'Security', icon: Shield, desc: 'Access Control' },
        { name: 'Appearance', icon: Palette, desc: 'Branding' },
        { name: 'Notifications', icon: Bell, desc: 'Email/SMS' },
        { name: 'Backup', icon: Database, desc: 'Maintenance' },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="animate-spin text-primary" size={40} />
            </div>
        );
    }

    return (
        <div className="space-y-8 max-w-5xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">System Settings</h2>
                    <p className="text-secondary text-sm">Configure school information and global preferences.</p>
                </div>
                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                            }`}
                    >
                        {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                        {message.text}
                    </motion.div>
                )}
            </div>

            {/* Tab Navigation */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.name}
                        onClick={() => setActiveTab(tab.name as TabType)}
                        className={`p-4 rounded-[24px] border transition-all text-left flex flex-col gap-3 group relative overflow-hidden ${activeTab === tab.name
                            ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                            : 'bg-background hover:bg-foreground/5 border-secondary/10 text-foreground'
                            }`}
                    >
                        <tab.icon size={20} className={activeTab === tab.name ? 'text-white' : 'text-primary'} />
                        <div>
                            <p className="font-bold text-sm">{tab.name}</p>
                            <p className={`text-[10px] ${activeTab === tab.name ? 'text-white/70' : 'text-secondary'}`}>
                                {tab.desc}
                            </p>
                        </div>
                    </button>
                ))}
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] space-y-8 min-h-[400px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6"
                    >
                        {activeTab === 'General' && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Globe className="text-primary" size={20} /> General School Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputField required label="School Name" icon={Globe} value={formData.schoolName} onChange={(val: string) => setFormData({ ...formData, schoolName: val })} />
                                    <InputField required label="Academic Session" icon={Clock} value={formData.session} onChange={(val: string) => setFormData({ ...formData, session: val })} />
                                    <InputField required label="Official Email" icon={Mail} type="email" value={formData.schoolEmail} onChange={(val: string) => setFormData({ ...formData, schoolEmail: val })} />
                                    <InputField label="Phone Number" icon={Phone} value={formData.schoolPhone} onChange={(val: string) => setFormData({ ...formData, schoolPhone: val })} />
                                    <div className="md:col-span-2">
                                        <InputField label="School Address" icon={MapPin} value={formData.schoolAddress} onChange={(val: string) => setFormData({ ...formData, schoolAddress: val })} />
                                    </div>
                                    <SelectField
                                        label="System Currency"
                                        value={formData.currency}
                                        options={['USD', 'EUR', 'GBP', 'PKR']}
                                        onChange={(val: string) => setFormData({ ...formData, currency: val })}
                                    />
                                </div>

                            </div>
                        )}

                        {activeTab === 'Security' && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Shield className="text-primary" size={20} /> Security & Access Control
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-6 bg-foreground/5 rounded-2xl border border-secondary/10 space-y-4">
                                        <h4 className="font-bold text-sm">Password Policy</h4>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-secondary">Minimum Length</span>
                                                <input
                                                    type="number"
                                                    value={formData.passwordPolicy.minLength}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        passwordPolicy: { ...formData.passwordPolicy, minLength: parseInt(e.target.value) }
                                                    })}
                                                    className="w-16 px-2 py-1 bg-background border border-secondary/10 rounded-lg text-sm outline-none"
                                                />
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-secondary">Require Special Char</span>
                                                <input
                                                    type="checkbox"
                                                    checked={formData.passwordPolicy.requireSpecialChar}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        passwordPolicy: { ...formData.passwordPolicy, requireSpecialChar: e.target.checked }
                                                    })}
                                                    className="w-4 h-4 accent-primary"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-foreground/5 rounded-2xl border border-secondary/10 flex flex-col justify-center items-center text-center space-y-2">
                                        <Lock className="text-secondary" size={32} />
                                        <h4 className="font-bold text-sm text-secondary">Advanced Security</h4>
                                        <p className="text-[10px] text-secondary/60">Two-factor authentication and session controls are managed at the user level.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Appearance' && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Palette className="text-primary" size={20} /> Theme & Branding
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2 space-y-4">
                                        <label className="text-xs font-bold uppercase text-secondary">School Logo</label>
                                        <div className="flex items-center gap-6 p-6 bg-foreground/5 rounded-2xl border border-secondary/10">
                                            <div className="w-20 h-20 rounded-xl bg-background border border-secondary/10 flex items-center justify-center overflow-hidden">
                                                {formData.logo ? (
                                                    <img src={formData.logo} alt="Logo" className="w-full h-full object-contain" />
                                                ) : (
                                                    <Globe className="text-secondary/20" size={32} />
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold cursor-pointer hover:scale-105 transition-all shadow-lg shadow-primary/20">
                                                    <Upload size={14} />
                                                    Upload New Logo
                                                    <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                                                </label>
                                                <p className="text-[10px] text-secondary">Recommended size: 200x200px. PNG or SVG preferred.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <SelectField
                                        label="System Theme"
                                        value={formData.theme}
                                        options={['light', 'dark']}
                                        onChange={(val: string) => setFormData({ ...formData, theme: val })}
                                    />
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-secondary">Primary Brand Color</label>
                                        <div className="flex gap-4">
                                            <input
                                                type="color"
                                                value={formData.primaryColor || '#000000'}
                                                onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                                                className="w-12 h-12 rounded-xl cursor-pointer border-none bg-transparent"
                                            />
                                            <input
                                                type="text"
                                                value={formData.primaryColor || '#000000'}
                                                onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                                                className="flex-1 px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Notifications' && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Bell className="text-primary" size={20} /> Notification Channels
                                </h3>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField label="SMTP Host" icon={Globe} value={formData.smtpSettings.host} onChange={(val: string) => setFormData({ ...formData, smtpSettings: { ...formData.smtpSettings, host: val } })} />
                                        <InputField label="SMTP Port" icon={Clock} type="number" value={formData.smtpSettings.port} onChange={(val: string) => setFormData({ ...formData, smtpSettings: { ...formData.smtpSettings, port: parseInt(val) } })} />
                                        <InputField label="SMTP User" icon={Mail} value={formData.smtpSettings.user} onChange={(val: string) => setFormData({ ...formData, smtpSettings: { ...formData.smtpSettings, user: val } })} />
                                        <InputField label="SMTP Password" icon={Lock} type="password" value={formData.smtpSettings.pass} onChange={(val: string) => setFormData({ ...formData, smtpSettings: { ...formData.smtpSettings, pass: val } })} />
                                    </div>
                                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-2xl text-xs">
                                        <strong>Note:</strong> SMS gateway settings are currently managed via the Global API configuration file.
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Backup' && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Database className="text-primary" size={20} /> System Maintenance
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <SelectField
                                        label="Automated Backup Frequency"
                                        value={formData.backupFrequency}
                                        options={['hourly', 'daily', 'weekly', 'monthly']}
                                        onChange={(val: string) => setFormData({ ...formData, backupFrequency: val })}
                                    />
                                    <div className="p-6 bg-foreground/5 rounded-2xl border border-secondary/10 flex flex-col justify-center items-center text-center space-y-4">
                                        <div className="flex items-center gap-2 text-secondary">
                                            <Clock size={16} />
                                            <span className="text-xs">Last Backup: {formData.lastBackup ? new Date(formData.lastBackup).toLocaleString() : 'Never'}</span>
                                        </div>
                                        <button
                                            type="button"
                                            className="px-6 py-2 bg-foreground/5 hover:bg-foreground/10 border border-secondary/10 rounded-xl text-xs font-bold transition-colors flex items-center gap-2"
                                        >
                                            <RefreshCcw size={14} /> Run Manual Backup
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                <div className="pt-6 border-t border-secondary/10 flex justify-end">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="px-10 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        {submitting ? 'Saving Changes...' : 'Save Settings'}
                    </button>
                </div>
            </form>
        </div>
    );
}

function InputField({ label, icon: Icon, value, onChange, type = 'text', placeholder = '', required = false }: any) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase text-secondary tracking-widest">{label}</label>
            <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-primary transition-colors">
                    <Icon size={16} />
                </div>
                <input
                    type={type}
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    required={required}
                    className="w-full pl-11 pr-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm"
                />
            </div>
        </div>
    );
}


function SelectField({ label, value, options, onChange }: any) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase text-secondary tracking-widest">{label}</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-3.5 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none focus:border-primary/50 transition-all text-sm appearance-none cursor-pointer"
            >
                {options.map((opt: string) => (
                    <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
                ))}
            </select>
        </div>
    );
}
