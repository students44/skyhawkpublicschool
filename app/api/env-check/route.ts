import { NextResponse } from 'next/server';

export async function GET(req: Request) {
    const keys = Object.keys(process.env);
    const summary = {
        MONGODB_URI_exists: !!process.env.MONGODB_URI,
        MONGODB_URI_start: process.env.MONGODB_URI ? process.env.MONGODB_URI.substring(0, 10) : 'none',
        NODE_ENV: process.env.NODE_ENV,
        NEXTAUTH_SECRET_exists: !!process.env.NEXTAUTH_SECRET,
        all_keys: keys.filter(k => !k.toLowerCase().includes('secret') && !k.toLowerCase().includes('key') && !k.toLowerCase().includes('password'))
    };
    return NextResponse.json(summary, { status: 200 });
}
