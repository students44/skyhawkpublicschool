import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Exam from '@/models/Exam';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const data = await req.json();
        const updatedExam = await Exam.findByIdAndUpdate(id, data, { new: true });
        if (!updatedExam) {
            return NextResponse.json({ error: 'Exam not found' }, { status: 404 });
        }
        return NextResponse.json(updatedExam);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const deletedExam = await Exam.findByIdAndDelete(id);
        if (!deletedExam) {
            return NextResponse.json({ error: 'Exam not found' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Exam deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
