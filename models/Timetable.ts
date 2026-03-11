import mongoose from 'mongoose';

const TimetableSchema = new mongoose.Schema({
    classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    day: {
        type: String,
        enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        required: true
    },
    slots: [
        {
            subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
            teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
            startTime: { type: String },
            endTime: { type: String },
        }
    ],
});

export default mongoose.models.Timetable || mongoose.model('Timetable', TimetableSchema);
