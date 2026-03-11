import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Setting from '@/models/Setting';

export async function GET() {
    await connectDB();
    try {
        let settings = await Setting.findOne();
        if (!settings) {
            // Create default settings if none exist
            settings = await Setting.create({
                schoolName: "SkyHawk Public School",
                session: "2025-2026",
                currency: "USD",
                theme: "light"
            });
        }
        return NextResponse.json(settings);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const body = await req.json();
        let settings = await Setting.findOne();

        // Omit immutable fields to prevent Mongoose errors
        const { _id, __v, createdAt, updatedAt, ...updateData } = body;

        if (settings) {
            settings = await Setting.findByIdAndUpdate(settings._id, updateData, { new: true });
        } else {
            settings = await Setting.create(updateData);
        }

        return NextResponse.json(settings);
    } catch (error: any) {

        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
