import mongoose from 'mongoose';
const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    department: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true,
        minimum: 0
    },
    dateOfJoining: {
        type: Date,
        required: true,
        default: Date.now
    },
    age: {
        type: Number,
        required: true,
        minimum: 18
    },
    timestamps: true
});
export default mongoose.model('Employee', employeeSchema);
