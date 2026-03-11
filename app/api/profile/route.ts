import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import connectDB from '@/lib/mongodb';
import Student from '@/models/Student';
import Teacher from '@/models/Teacher';
import User from '@/models/User';

export async function GET() {
    await connectDB();
    const session: any = await getServerSession(authOptions as any);

    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { role, id: userId } = session.user;

    try {
        if (role === 'student') {
            const student = await Student.findOne({ userId }).populate('classId');
            return NextResponse.json(student);
        } else if (role === 'teacher') {
            const teacher = await Teacher.findOne({ userId });
            return NextResponse.json(teacher);
        } else {
            return NextResponse.json({ role, userId });
        }
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    const session: any = await getServerSession(authOptions as any);

    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { role, id: userId } = session.user;

    try {
        const body = await req.json();
        const { name, photo, email } = body;

        if (role === 'admin') {
            const updatedUser = await User.findByIdAndUpdate(userId, { name, photo, email }, { new: true });
            return NextResponse.json(updatedUser);
        } else if (role === 'student') {
            await User.findByIdAndUpdate(userId, { photo });
            const updatedStudent = await Student.findOneAndUpdate({ userId }, { name, photo }, { new: true });
            return NextResponse.json(updatedStudent);
        } else if (role === 'teacher') {
            await User.findByIdAndUpdate(userId, { photo });
            const teacher = await Teacher.findOneAndUpdate({ userId }, body, { new: true });
            return NextResponse.json(teacher);
        } else {
            return NextResponse.json({ error: 'Role not supported for updates' }, { status: 400 });
        }
    } catch (error: any) {
        console.error('Profile Update Error:', error);
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
}
