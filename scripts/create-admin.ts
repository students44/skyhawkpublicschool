import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../lib/mongodb';
import User from '../models/User';
import * as fs from 'fs';
import * as path from 'path';

// --- EDIT THESE VALUES ---
const CUSTOM_EMAIL = 'your-email@example.com';
const CUSTOM_PASSWORD = 'your-secure-password';
const CUSTOM_NAME = 'Admin User';
// --------------------------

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

async function createAdmin() {
    loadEnv();

    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            console.error('❌ MONGODB_URI not found in .env.local');
            process.exit(1);
        }

        console.log('Connecting to MongoDB Atlas...');
        await connectDB();
        console.log('✅ Connected.');

        const existingUser = await User.findOne({ email: CUSTOM_EMAIL });
        if (existingUser) {
            console.log(`⚠️  User with email ${CUSTOM_EMAIL} already exists. Updating role to admin...`);
            existingUser.role = 'admin';
            await existingUser.save();
            console.log('✅ User updated to Admin role.');
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash(CUSTOM_PASSWORD, 10);
        const admin = new User({
            name: CUSTOM_NAME,
            email: CUSTOM_EMAIL,
            password: hashedPassword,
            role: 'admin',
            status: 'active'
        });

        await admin.save();
        console.log('🚀 Custom Admin account created successfully!');
        console.log('----------------------------');
        console.log('Email: ' + CUSTOM_EMAIL);
        console.log('Password: ' + CUSTOM_PASSWORD);
        console.log('----------------------------');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating account:', error);
        process.exit(1);
    }
}

createAdmin();
