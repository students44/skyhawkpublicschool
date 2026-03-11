import mongoose from 'mongoose';

const NoticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    message: { type: String, required: true },
    audience: {
        type: String,
        enum: ["all", "students", "teachers", "parents"],
        default: "all"
    },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Notice || mongoose.model('Notice', NoticeSchema);
