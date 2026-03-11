import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    fatherName: { type: String },
    dob: { type: Date },
    gender: { type: String, enum: ["male", "female", "other"] },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
    section: { type: String },
    rollNo: { type: String },
    phone: { type: String },
    address: { type: String },
    photo: { type: String },
});

export default mongoose.models.Student || mongoose.model('Student', StudentSchema);
