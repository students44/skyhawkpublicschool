import mongoose from 'mongoose';

const TeacherSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    qualification: { type: String },
    subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
    phone: { type: String },
    salary: { type: Number },
    joiningDate: { type: Date, default: Date.now },
});

export default mongoose.models.Teacher || mongoose.model('Teacher', TeacherSchema);
