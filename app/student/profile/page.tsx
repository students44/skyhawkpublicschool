'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import { User, Mail, Camera, Save, Loader2, CheckCircle2, AlertCircle, GraduationCap, MapPin, Phone } from 'lucide-react';

export default function StudentProfile() {
    const { data: session, update } = useSession();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [studentData, setStudentData] = useState<any>(null);
    const [formData, setFormData] = useState({
        photo: ''
    });

    useEffect(() => {
        if (session?.user) {
            fetchProfile();
        }
    }, [session]);

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/profile');
            const data = await res.json();
            if (res.ok) {
                setStudentData(data);
                setFormData({
                    photo: data.photo || ''
                });
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
                setFormData(prev => ({ ...prev, photo: data.url }));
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
            const res = await fetch('/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...studentData, photo: formData.photo }),
            });
            if (res.ok) {
                setMessage({ type: 'success', text: 'Profile picture updated!' });
                // Update session
                await update({
                    ...session,
                    user: {
                        ...session?.user,
                        image: formData.photo
                    }
                });
                setTimeout(() => setMessage(null), 3000);
            } else {
                const data = await res.json();
                setMessage({ type: 'error', text: data.error || 'Update failed' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred' });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="animate-spin text-primary" size={40} />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">My Profile</h2>
                    <p className="text-secondary text-sm">View your student details and update your profile picture.</p>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Picture Section */}
                <div className="md:col-span-1 space-y-4">
                    <form onSubmit={handleSubmit} className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] flex flex-col items-center gap-6">
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 bg-primary/10 flex items-center justify-center">
                                {formData.photo ? (
                                    <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <User size={48} className="text-primary/40" />
                                )}
                            </div>
                            <label className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full cursor-pointer hover:scale-110 active:scale-95 transition-all shadow-lg shadow-primary/20">
                                <Camera size={18} />
                                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                            </label>
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold">{studentData?.name}</h4>
                            <p className="text-xs text-secondary">Roll No: {studentData?.rollNo || 'N/A'}</p>
                        </div>
                        <button
                            type="submit"
                            disabled={submitting || formData.photo === (studentData?.photo || '')}
                            className="w-full py-3 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                        >
                            {submitting ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                            Save Photo
                        </button>
                    </form>
                </div>

                {/* Details Section (Read Only) */}
                <div className="md:col-span-2">
                    <div className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[32px] space-y-8">
                        <div>
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <GraduationCap className="text-primary" size={20} /> Academic Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InfoItem label="Class" value={studentData?.classId?.name || 'N/A'} />
                                <InfoItem label="Section" value={studentData?.section || 'N/A'} />
                                <InfoItem label="Father Name" value={studentData?.fatherName || 'N/A'} />
                                <InfoItem label="Gender" value={studentData?.gender || 'N/A'} className="capitalize" />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-secondary/10">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Phone className="text-primary" size={20} /> Contact Details
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InfoItem label="Phone" value={studentData?.phone || 'N/A'} />
                                <InfoItem label="Address" value={studentData?.address || 'N/A'} className="md:col-span-2" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoItem({ label, value, className = '' }: { label: string, value: string, className?: string }) {
    return (
        <div className={`space-y-1 ${className}`}>
            <p className="text-[10px] font-bold uppercase text-secondary tracking-widest">{label}</p>
            <p className="text-sm font-medium">{value}</p>
        </div>
    );
}
