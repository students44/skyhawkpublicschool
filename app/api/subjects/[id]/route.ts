import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Subject from '@/models/Subject';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const data = await req.json();
        const updatedSubject = await Subject.findByIdAndUpdate(id, data, { new: true });
        if (!updatedSubject) {
            return NextResponse.json({ error: 'Subject not found' }, { status: 404 });
        }
        return NextResponse.json(updatedSubject);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const deletedSubject = await Subject.findByIdAndDelete(id);
        if (!deletedSubject) {
            return NextResponse.json({ error: 'Subject not found' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Subject deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
