'use client';

import React, { useEffect, useState } from 'react';
import TimetablePage from '@/app/admin/timetable/page';

export default function TeacherTimetablePage() {
    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        fetch('/api/profile')
            .then(res => res.json())
            .then(data => setProfile(data))
            .catch(err => console.error('Error fetching profile:', err));
    }, []);

    return <TimetablePage role="teacher" filterId={profile?._id} />;
}
