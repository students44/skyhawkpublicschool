'use client';

import React from 'react';
import AttendancePage from '@/app/admin/attendance/page';

export default function TeacherAttendancePage() {
    return (
        <div className="space-y-6">
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl mb-4">
                <p className="text-blue-500 text-sm font-medium italic">
                    Tip: You are marking attendance for your primary assigned class by default.
                </p>
            </div>
            <AttendancePage />
        </div>
    );
}
