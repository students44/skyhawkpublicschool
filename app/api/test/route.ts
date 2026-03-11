import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    return NextResponse.json({ message: "API is reachable" }, { status: 200 });
}

export async function GET(req: Request) {
    return NextResponse.json({ message: "API is reachable (GET)" }, { status: 200 });
}
