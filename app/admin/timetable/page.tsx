'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, User, School } from 'lucide-react';

// The Timetable schema groups slots by classId + day.
// We flatten everything into a simple list for display.
interface FlatSlot {
    _slotId: string;
    _timetableId: string;
    day: string;
    classId?: { _id: string; name: string; section: string };
    subjectId?: { _id: string; name: string };
    teacherId?: { _id: string; name: string };
    startTime: string;
    endTime: string;
}

interface TimetablePageProps {
    role?: 'admin' | 'student' | 'teacher';
    filterId?: string; // classId for student, teacherId for teacher
}

export default function TimetablePage({ role = 'admin', filterId }: TimetablePageProps) {
    const [flatSlots, setFlatSlots] = useState<FlatSlot[]>([]);
    const [classes, setClasses] = useState<any[]>([]);
    const [subjects, setSubjects] = useState<any[]>([]);
    const [teachers, setTeachers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editId, setEditId] = useState<{ timetableId: string, slotId: string } | null>(null);

    const [formData, setFormData] = useState({
        classId: '',
        subjectId: '',
        teacherId: '',
        day: 'Monday',
        startTime: '',
        endTime: '',
    });

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    useEffect(() => {
        fetchInitialData();
    }, [filterId, role]);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            let tableUrl = '/api/timetable';
            if (role === 'student' && filterId) tableUrl += `?classId=${filterId}`;
            if (role === 'teacher' && filterId) tableUrl += `?teacherId=${filterId}`;

            const [tableRes, clsRes, subRes, techRes] = await Promise.all([
                fetch(tableUrl),
                fetch('/api/classes'),
                fetch('/api/subjects'),
                fetch('/api/teachers')
            ]);

            const [tableData, clsData, subData, techData] = await Promise.all([
                tableRes.json(),
                clsRes.json(),
                subRes.json(),
                techRes.json()
            ]);

            setClasses(Array.isArray(clsData) ? clsData : []);
            setSubjects(Array.isArray(subData) ? subData : []);
            setTeachers(Array.isArray(techData) ? techData : []);

            if (Array.isArray(tableData)) {
                const flattened: FlatSlot[] = [];
                for (const timetable of tableData) {
                    if (Array.isArray(timetable.slots)) {
                        for (const slot of timetable.slots) {
                            // Extra client-side filter for teacher role if API doesn't fully support it yet
                            if (role === 'teacher' && filterId && slot.teacherId?._id !== filterId) continue;

                            flattened.push({
                                _slotId: slot._id,
                                _timetableId: timetable._id,
                                day: timetable.day,
                                classId: timetable.classId,
                                subjectId: slot.subjectId,
                                teacherId: slot.teacherId,
                                startTime: slot.startTime,
                                endTime: slot.endTime,
                            });
                        }
                    }
                }
                setFlatSlots(flattened);
            } else {
                setFlatSlots([]);
            }
        } catch (error) {
            console.error('Error fetching timetable data:', error);
            setFlatSlots([]);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (slot: FlatSlot) => {
        setEditId({ timetableId: slot._timetableId, slotId: slot._slotId });
        setFormData({
            classId: slot.classId?._id || '',
            subjectId: slot.subjectId?._id || '',
            teacherId: slot.teacherId?._id || '',
            day: slot.day,
            startTime: slot.startTime,
            endTime: slot.endTime,
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (timetableId: string, slotId: string) => {
        if (!confirm('Remove this timetable slot?')) return;
        try {
            const res = await fetch(`/api/timetable/${timetableId}/slots/${slotId}`, { method: 'DELETE' });
            if (res.ok) {
                fetchInitialData();
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to delete slot');
            }
        } catch (error) {
            console.error('Error deleting slot:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            const url = editId
                ? `/api/timetable/${editId.timetableId}/slots/${editId.slotId}`
                : '/api/timetable';

            const method = editId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (res.ok) {
                closeModal();
                fetchInitialData();
            } else {
                setError(data.error || `Failed to ${editId ? 'update' : 'schedule'} slot`);
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error('Error saving timetable slot:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditId(null);
        setFormData({ classId: '', subjectId: '', teacherId: '', day: 'Monday', startTime: '', endTime: '' });
        setError('');
    };

    const slotsForDay = (day: string) =>
        flatSlots.filter(s => s.day === day).sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));

    // If student, filter by classId locally too just in case
    const filteredDays = days;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold">
                        {role === 'admin' ? 'Class Timetable' : role === 'teacher' ? 'Your Schedule' : 'Your Timetable'}
                    </h2>
                    <p className="text-secondary">
                        {role === 'admin'
                            ? 'Schedule weekly lessons and manage teacher assignments.'
                            : 'View upcoming classes and assignments.'}
                    </p>
                </div>
                {role === 'admin' && (
                    <button
                        onClick={() => { setError(''); setIsModalOpen(true); }}
                        className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/20 cursor-pointer"
                    >
                        <Plus size={20} /> Add Slot
                    </button>
                )}
            </div>

            {loading ? (
                <div className="grid grid-cols-1 xl:grid-cols-6 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="space-y-3">
                            <div className="h-6 w-24 bg-secondary/10 rounded-full animate-pulse" />
                            <div className="h-28 bg-secondary/10 rounded-[24px] animate-pulse" />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-6 gap-6">
                    {days.map((day, idx) => (
                        <div key={day} className="space-y-4">
                            <h3 className="text-lg font-bold flex items-center gap-2 px-2">
                                <span className={`w-2 h-2 rounded-full ${idx % 2 === 0 ? 'bg-primary' : 'bg-indigo-500'}`} />
                                {day}
                            </h3>
                            <div className="space-y-3">
                                <AnimatePresence mode="popLayout">
                                    {slotsForDay(day).length > 0 ? (
                                        slotsForDay(day).map((slot) => (
                                            <motion.div
                                                key={slot._slotId}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="p-5 rounded-[24px] bg-background border border-secondary/10 hover:border-primary/50 transition-all shadow-sm group relative overflow-hidden"
                                            >
                                                {role === 'admin' && (
                                                    <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={() => handleEdit(slot)}
                                                            className="p-1.5 hover:text-primary transition-colors cursor-pointer rounded-lg hover:bg-primary/10"
                                                        >
                                                            <Plus size={13} className="rotate-45" /> {/* Use Plus rotated or similar icon */}
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(slot._timetableId, slot._slotId)}
                                                            className="p-1.5 hover:text-red-500 transition-colors cursor-pointer rounded-lg hover:bg-red-500/10"
                                                        >
                                                            <Trash2 size={13} />
                                                        </button>
                                                    </div>
                                                )}
                                                <p className="text-[10px] font-bold text-primary uppercase tracking-tighter mb-1">
                                                    {slot.startTime} – {slot.endTime}
                                                </p>
                                                <h4 className="font-bold text-sm mb-2 pr-6">{slot.subjectId?.name || '—'}</h4>
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-1.5 text-[11px] text-secondary">
                                                        <User size={11} /> {slot.teacherId?.name || 'Unassigned'}
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-[11px] text-secondary">
                                                        <School size={11} />
                                                        {slot.classId
                                                            ? `${slot.classId.name} (${slot.classId.section})`
                                                            : '—'}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <div className="p-5 rounded-[24px] border border-dashed border-secondary/20 flex items-center justify-center text-[11px] text-secondary min-h-[80px]">
                                            No classes
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={closeModal}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm cursor-pointer"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md bg-background border border-secondary/20 rounded-[32px] p-8 shadow-2xl space-y-6"
                        >
                            <h3 className="text-2xl font-bold">{editId ? 'Edit Lesson' : 'Schedule Lesson'}</h3>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-sm font-medium"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-secondary">Class</label>
                                        <select required disabled={!!editId} value={formData.classId} onChange={(e) => setFormData({ ...formData, classId: e.target.value })} className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none cursor-pointer appearance-none disabled:opacity-50 disabled:cursor-not-allowed">
                                            <option value="">Select</option>
                                            {classes.map(c => <option key={c._id} value={c._id}>{c.name} – {c.section}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-secondary">Day</label>
                                        <select required disabled={!!editId} value={formData.day} onChange={(e) => setFormData({ ...formData, day: e.target.value })} className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none cursor-pointer appearance-none disabled:opacity-50 disabled:cursor-not-allowed">
                                            {days.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-secondary">Subject</label>
                                    <select required value={formData.subjectId} onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })} className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none cursor-pointer appearance-none">
                                        <option value="">Select Subject</option>
                                        {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-secondary">Teacher</label>
                                    <select value={formData.teacherId} onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })} className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none cursor-pointer appearance-none">
                                        <option value="">Select Teacher (Optional)</option>
                                        {teachers.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-secondary">Start Time</label>
                                        <input type="time" required value={formData.startTime} onChange={(e) => setFormData({ ...formData, startTime: e.target.value })} className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-secondary">End Time</label>
                                        <input type="time" required value={formData.endTime} onChange={(e) => setFormData({ ...formData, endTime: e.target.value })} className="w-full px-4 py-3 bg-foreground/5 border border-secondary/10 rounded-2xl outline-none" />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-2">
                                    <button type="button" onClick={closeModal} className="flex-1 py-4 bg-foreground/5 rounded-2xl font-bold cursor-pointer hover:bg-foreground/10 transition-colors">Cancel</button>
                                    <button type="submit" disabled={submitting} className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-95 transition-all">
                                        {submitting ? (editId ? 'Updating...' : 'Scheduling...') : (editId ? 'Update' : 'Schedule')}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
