import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Timetable from '@/models/Timetable';

export async function GET(req: Request) {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const classId = searchParams.get('classId');
    const teacherId = searchParams.get('teacherId');

    try {
        let query: any = {};
        if (classId) query.classId = classId;

        // If teacherId is provided, we filter documents that have at least one slot with this teacher
        // Note: Client-side filtering is also used in the component for better precision
        if (teacherId) {
            query['slots.teacherId'] = teacherId;
        }

        const timetables = await Timetable.find(query)
            .populate('classId', 'name section')
            .populate('slots.subjectId', 'name')
            .populate('slots.teacherId', 'name');
        return NextResponse.json(timetables);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch timetable' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const { classId, day, subjectId, teacherId, startTime, endTime } = await req.json();

        if (!classId || !day || !startTime || !endTime) {
            return NextResponse.json({ error: 'classId, day, startTime, and endTime are required' }, { status: 400 });
        }

        // 1. Check for Teacher Conflict (Any class, same day, overlapping time)
        if (teacherId) {
            const teacherConflict = await Timetable.findOne({
                day,
                'slots': {
                    $elemMatch: {
                        teacherId,
                        startTime: { $lt: endTime },
                        endTime: { $gt: startTime }
                    }
                }
            }).populate('classId', 'name section');

            if (teacherConflict) {
                return NextResponse.json({
                    error: `Teacher is already scheduled for Class ${teacherConflict.classId.name} (${teacherConflict.classId.section}) at this time.`
                }, { status: 400 });
            }
        }

        // 2. Check for Class Conflict (Same class, same day, overlapping time)
        const classConflict = await Timetable.findOne({
            classId,
            day,
            'slots': {
                $elemMatch: {
                    startTime: { $lt: endTime },
                    endTime: { $gt: startTime }
                }
            }
        });

        if (classConflict) {
            return NextResponse.json({
                error: 'This class already has a lesson scheduled during this time.'
            }, { status: 400 });
        }

        const slot = { subjectId, teacherId: teacherId || null, startTime, endTime };

        // Find existing timetable for this class+day and push a new slot, or create one
        const timetable = await Timetable.findOneAndUpdate(
            { classId, day },
            { $push: { slots: slot } },
            { new: true, upsert: true }
        );

        return NextResponse.json(timetable, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
