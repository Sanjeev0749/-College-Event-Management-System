import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    organizerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    capacity: { type: Number, default: 0 }, // 0 means unlimited
    category: { 
        type: String, 
        enum: ['sports', 'cultural', 'technical', 'academic', 'other'],
        default: 'other'
    },
    imageUrl: {
        type: String,
        default: ''
    },
}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);
export default Event;
