import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Attendance from '@/models/Attendance';

export async function GET(req: Request) {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const dateStr = searchParams.get('date') || new Date().toISOString().split('T')[0];
    const date = new Date(dateStr);

    try {
        const attendance = await Attendance.find({
            date: {
                $gte: new Date(date.setHours(0, 0, 0, 0)),
                $lte: new Date(date.setHours(23, 59, 59, 999))
            }
        }).populate('userId', 'name role');
        return NextResponse.json(attendance);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json(); // Array of { userId, role, status, date }

        const records = Array.isArray(data) ? data : [data];

        const results = await Promise.all(records.map(async (record) => {
            return await Attendance.findOneAndUpdate(
                {
                    userId: record.userId,
                    date: record.date ? new Date(record.date).setHours(0, 0, 0, 0) : new Date().setHours(0, 0, 0, 0)
                },
                { ...record, date: record.date || new Date().setHours(0, 0, 0, 0) },
                { upsate: true, new: true, upsert: true }
            );
        }));

        return NextResponse.json(results);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
