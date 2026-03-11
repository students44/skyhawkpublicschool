import mongoose from 'mongoose';

const SettingSchema = new mongoose.Schema({
    // General Info
    schoolName: { type: String, default: "SkyHawk Public School" },
    schoolEmail: { type: String, default: "info@skyhawk.edu" },
    schoolPhone: { type: String, default: "+1 234 567 890" },
    schoolAddress: { type: String, default: "123 Education St, Knowledge City" },
    logo: { type: String },
    session: { type: String, default: "2025-2026" },
    currency: { type: String, default: "USD" },

    // Appearance
    theme: { type: String, enum: ["light", "dark"], default: "light" },
    primaryColor: { type: String, default: "#000000" },

    // Security
    passwordPolicy: {
        minLength: { type: Number, default: 8 },
        requireSpecialChar: { type: Boolean, default: true }
    },

    // Notifications
    smtpSettings: {
        host: { type: String },
        port: { type: Number },
        user: { type: String },
        pass: { type: String }
    },

    // Maintenance
    lastBackup: { type: Date },
    backupFrequency: { type: String, default: "daily" }
}, { timestamps: true });


export default mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
