import mongoose from 'mongoose';
import connectDB from '../lib/mongodb';
import User from '../models/User';
import * as fs from 'fs';
import * as path from 'path';

function loadEnv() {
    const envPath = path.resolve(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
        const envFile = fs.readFileSync(envPath, 'utf8');
        envFile.split('\n').forEach(line => {
            const [key, ...valueParts] = line.split('=');
            if (key && valueParts.length > 0) {
                process.env[key.trim()] = valueParts.join('=').trim();
            }
        });
    }
}

async function verify() {
    loadEnv();
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            console.error('❌ MONGODB_URI not found.');
            process.exit(1);
        }

        console.log('Connecting to MongoDB Atlas...');
        await connectDB();
        console.log('✅ Connected.');

        const adminEmail = 'admin@school.com';
        const user = await User.findOne({ email: adminEmail });

        if (user) {
            console.log('✅ Admin user found:');
            console.log('   Name:', user.name);
            console.log('   Email:', user.email);
            console.log('   Role:', user.role);
            console.log('   Status:', user.status);
            console.log('   ID:', user._id);
        } else {
            console.log('❌ Admin user NOT found in database.');
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

verify();
