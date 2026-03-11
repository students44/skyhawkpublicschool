import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Student from '@/models/Student';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
    await connectDB();
    try {
        const students = await Student.find().populate('userId', 'name email role status');
        return NextResponse.json(students);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json();

        // 1. Create User account for student
        const hashedPassword = await bcrypt.hash(data.password || 'Student123!', 10);
        const user = await User.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: 'student',
        });

        // 2. Create Student profile
        const student = await Student.create({
            ...data,
            userId: user._id,
        });

        return NextResponse.json(student, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
