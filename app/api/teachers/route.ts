import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
    await connectDB();
    try {
        const teachers = await Teacher.find()
            .populate('userId', 'name email role status')
            .populate('subjects', 'name');
        return NextResponse.json(teachers);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch teachers' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const data = await req.json();

        // 1. Create User account for teacher
        const hashedPassword = await bcrypt.hash(data.password || 'Teacher123!', 10);
        const user = await User.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: 'teacher',
        });

        // 2. Create Teacher profile
        const teacher = await Teacher.create({
            ...data,
            userId: user._id,
        });

        return NextResponse.json(teacher, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
