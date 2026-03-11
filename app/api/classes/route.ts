import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';

export async function GET() {
    await connectDB();
    try {
        const classes = await Class.find().populate('classTeacherId', 'name');
        return NextResponse.json(classes);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch classes' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json();
        const newClass = await Class.create(data);
        return NextResponse.json(newClass, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
