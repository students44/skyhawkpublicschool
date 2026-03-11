import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["admin", "teacher", "student", "parent", "accountant"],
        default: "student"
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },
    photo: { type: String },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
