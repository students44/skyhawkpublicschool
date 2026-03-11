import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const data = await req.json();
        const updatedClass = await Class.findByIdAndUpdate(id, data, { new: true });
        if (!updatedClass) {
            return NextResponse.json({ error: 'Class not found' }, { status: 404 });
        }
        return NextResponse.json(updatedClass);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const deletedClass = await Class.findByIdAndDelete(id);
        if (!deletedClass) {
            return NextResponse.json({ error: 'Class not found' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Class deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
