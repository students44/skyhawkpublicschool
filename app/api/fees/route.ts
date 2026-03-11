import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Fee from '@/models/Fee';

export async function GET() {
    await connectDB();
    try {
        const fees = await Fee.find().populate('studentId', 'name');
        return NextResponse.json(fees);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch fees' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json();
        const fee = await Fee.create(data);
        return NextResponse.json(fee, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
