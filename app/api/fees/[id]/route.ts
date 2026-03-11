import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Fee from '@/models/Fee';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    const { id } = await params;
    try {
        const body = await req.json();
        const { _id, createdAt, updatedAt, ...updateData } = body;
        const fee = await Fee.findByIdAndUpdate(id, updateData, { new: true });
        if (!fee) return NextResponse.json({ error: 'Fee record not found' }, { status: 404 });
        return NextResponse.json(fee);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    const { id } = await params;
    try {
        const fee = await Fee.findByIdAndDelete(id);
        if (!fee) return NextResponse.json({ error: 'Fee record not found' }, { status: 404 });
        return NextResponse.json({ message: 'Fee record deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
