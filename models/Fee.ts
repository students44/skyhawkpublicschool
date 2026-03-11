import mongoose from 'mongoose';

const FeeSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    amount: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["paid", "unpaid"], default: "unpaid" },
    paymentMethod: { type: String },
    transactionId: { type: String },
    description: { type: String },
}, { timestamps: true });


export default mongoose.models.Fee || mongoose.model('Fee', FeeSchema);
