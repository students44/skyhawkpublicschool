import mongoose from 'mongoose';

const AttendanceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: ["student", "teacher"], required: true },
    date: { type: Date, required: true, default: Date.now },
    status: { type: String, enum: ["present", "absent", "leave"], required: true },
});

export default mongoose.models.Attendance || mongoose.model('Attendance', AttendanceSchema);
