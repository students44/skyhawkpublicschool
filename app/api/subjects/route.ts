import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Subject from '@/models/Subject';

export async function GET() {
    await connectDB();
    try {
        const subjects = await Subject.find().populate('classId', 'name section').populate('teacherId', 'name');
        return NextResponse.json(subjects);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch subjects' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json();
        const newSubject = await Subject.create(data);
        return NextResponse.json(newSubject, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
