import mongoose from 'mongoose';

const ExamSchema = new mongoose.Schema({
    name: { type: String, required: true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    startDate: { type: Date },
    endDate: { type: Date },
});

export default mongoose.models.Exam || mongoose.model('Exam', ExamSchema);
