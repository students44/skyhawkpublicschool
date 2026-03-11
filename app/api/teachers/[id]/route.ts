import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import User from '@/models/User';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const data = await req.json();

        // Update Teacher profile
        const updatedTeacher = await Teacher.findByIdAndUpdate(id, data, { new: true });

        if (!updatedTeacher) {
            return NextResponse.json({ error: 'Teacher not found' }, { status: 404 });
        }

        // If name is updated, update the associated User name as well
        if (data.name) {
            await User.findByIdAndUpdate(updatedTeacher.userId, { name: data.name });
        }

        return NextResponse.json(updatedTeacher);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    await connectDB();
    try {
        const { id } = await params;
        const teacher = await Teacher.findById(id);
        if (!teacher) {
            return NextResponse.json({ error: 'Teacher not found' }, { status: 404 });
        }

        // Delete associated User
        if (teacher.userId) {
            await User.findByIdAndDelete(teacher.userId);
        }

        // Delete Teacher profile
        await Teacher.findByIdAndDelete(id);

        return NextResponse.json({ message: 'Teacher and associated user deleted successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
