import mongoose from 'mongoose';
import dns from 'dns';

// Fix for SRV resolution issues on Windows
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
    console.warn("⚠️ DNS setServers failed, DNS SRV resolution might fail.");
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

async function connectDB() {
    if (mongoose.connection.readyState >= 1) {
        return;
    }

    try {
        // Double check DNS in case it was reset
        try {
            dns.setServers(['8.8.8.8', '8.8.4.4']);
        } catch (e) { }

        const opts = {
            family: 4, // Force IPv4 to avoid ECONNREFUSED on Windows
            serverApi: {
                version: '1' as const,
                strict: true,
                deprecationErrors: true,
            }
        };

        console.log("🛠️ Connecting to MongoDB with IPv4 forcing...");
        await mongoose.connect(MONGODB_URI as string, opts);
        console.log("🚀 Connected to MongoDB successfully!");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error);
        throw error;
    }
}

export default connectDB;
