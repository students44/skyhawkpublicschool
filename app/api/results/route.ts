import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Result from '@/models/Result';

export async function GET(req: Request) {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const examId = searchParams.get('examId');

    try {
        const query = examId ? { examId } : {};
        const results = await Result.find(query)
            .populate('studentId', 'name')
            .populate('examId', 'name')
            .populate('subjectId', 'name');
        return NextResponse.json(results);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch results' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json(); // Single result or array
        const records = Array.isArray(data) ? data : [data];
        const results = await Result.insertMany(records);
        return NextResponse.json(results, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
