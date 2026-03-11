import mongoose from 'mongoose';

const ClassSchema = new mongoose.Schema({
    name: { type: String, required: true },
    section: { type: String, required: true },
    classTeacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
});

export default mongoose.models.Class || mongoose.model('Class', ClassSchema);
