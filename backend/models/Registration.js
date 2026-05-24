import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    registerNumber: {
        type: String,
        required: true
    },
    studentClass: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    selectedSport: {
        type: String,
        required: false
    },
    attended: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

// Prevent duplicate registrations
registrationSchema.index({ studentId: 1, eventId: 1 }, { unique: true });

const Registration = mongoose.model('Registration', registrationSchema);
export default Registration;
