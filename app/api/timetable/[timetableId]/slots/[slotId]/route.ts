import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Timetable from '@/models/Timetable';

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ timetableId: string; slotId: string }> }
) {
    await connectDB();
    try {
        const { timetableId, slotId } = await params;

        const updatedTimetable = await Timetable.findByIdAndUpdate(
            timetableId,
            { $pull: { slots: { _id: slotId } } },
            { new: true }
        );

        if (!updatedTimetable) {
            return NextResponse.json({ error: 'Timetable document not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Slot deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ timetableId: string; slotId: string }> }
) {
    await connectDB();
    try {
        const { timetableId, slotId } = await params;
        const { subjectId, teacherId, startTime, endTime } = await req.json();

        // 1. Get the current timetable document to know the day and classId
        const currentTimetable = await Timetable.findById(timetableId);
        if (!currentTimetable) {
            return NextResponse.json({ error: 'Timetable document not found' }, { status: 404 });
        }

        const day = currentTimetable.day;
        const classId = currentTimetable.classId;

        // 2. Check for Teacher Conflict (Excluding the current slot)
        if (teacherId) {
            const teacherConflict = await Timetable.findOne({
                day,
                'slots': {
                    $elemMatch: {
                        _id: { $ne: slotId },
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

        // 3. Check for Class Conflict (Excluding the current slot)
        const classConflict = await Timetable.findOne({
            classId,
            day,
            'slots': {
                $elemMatch: {
                    _id: { $ne: slotId },
                    startTime: { $lt: endTime },
                    endTime: { $gt: startTime }
                }
            }
        });

        if (classConflict) {
            return NextResponse.json({
                error: 'This class already has another lesson scheduled during this time.'
            }, { status: 400 });
        }

        const result = await Timetable.findOneAndUpdate(
            { _id: timetableId, 'slots._id': slotId },
            {
                $set: {
                    'slots.$.subjectId': subjectId,
                    'slots.$.teacherId': teacherId || null,
                    'slots.$.startTime': startTime,
                    'slots.$.endTime': endTime,
                }
            },
            { new: true }
        );

        if (!result) {
            return NextResponse.json({ error: 'Slot not found' }, { status: 404 });
        }

        return NextResponse.json(result);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
