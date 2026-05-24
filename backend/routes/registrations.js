import express from 'express';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import { protect, organizerOrAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/registrations/:eventId
// @desc    Register a student for an event
// @access  Private/Student
router.post('/:eventId', protect, async (req, res) => {
    const { registerNumber, studentClass, phoneNumber, selectedSport } = req.body;

    if (!req.user) {
        return res.status(401).json({ message: 'Session expired. Please log out and log in again.' });
    }

    if (!registerNumber || !studentClass || !phoneNumber) {
        return res.status(400).json({ message: 'Please provide register number, class, and phone number' });
    }

    if (!/^\d{8}$/.test(registerNumber)) {
        return res.status(400).json({ message: 'Register number must be exactly 8 digits' });
    }

    if (!/^\d{10}$/.test(phoneNumber)) {
        return res.status(400).json({ message: 'Phone number must be exactly 10 digits' });
    }

    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Check if sport is required for sports events
        if (event.category === 'sports' && !selectedSport) {
            return res.status(400).json({ message: 'Please select a sport for this sports event' });
        }

        // Check capacity
        if (event.capacity > 0) {
            const currentRegs = await Registration.countDocuments({ eventId: event._id });
            if (currentRegs >= event.capacity) {
                return res.status(400).json({ message: 'Event is full' });
            }
        }

        const regExists = await Registration.findOne({ studentId: req.user._id, eventId: event._id });
        if (regExists) {
            return res.status(400).json({ message: 'You are already registered for this event' });
        }

        const registration = await Registration.create({
            studentId: req.user._id,
            eventId: event._id,
            registerNumber,
            studentClass,
            phoneNumber,
            selectedSport: selectedSport || ''
        });

        res.status(201).json(registration);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/registrations/my-events
// @desc    Get registered events for logged-in student
// @access  Private
router.get('/my-events/all', protect, async (req, res) => {
    try {
        const registrations = await Registration.find({ studentId: req.user._id })
            .populate('eventId');
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/registrations/event/:eventId
// @desc    Get all students registered for a specific event
// @access  Private/Organizer or Admin
router.get('/event/:eventId', protect, organizerOrAdmin, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (req.user.role === 'organizer' && event.organizerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view this event registrations' });
        }

        const registrations = await Registration.find({ eventId: req.params.eventId })
            .populate('studentId', 'name email');
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/registrations/:id/attendance
// @desc    Mark attendance for a student
// @access  Private/Organizer or Admin
router.put('/:id/attendance', protect, organizerOrAdmin, async (req, res) => {
    try {
        const registration = await Registration.findById(req.params.id).populate('eventId');

        if (!registration) {
            return res.status(404).json({ message: 'Registration not found' });
        }

        const event = registration.eventId;
        if (req.user.role === 'organizer' && event.organizerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized for this event' });
        }

        registration.attended = req.body.attended;
        const updatedReg = await registration.save();

        res.json(updatedReg);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/registrations/:eventId
// @desc    Unregister from an event
// @access  Private/Student
router.delete('/:eventId', protect, async (req, res) => {
    try {
        const registration = await Registration.findOne({ eventId: req.params.eventId, studentId: req.user._id });

        if (!registration) {
            return res.status(404).json({ message: 'Registration not found' });
        }

        await registration.deleteOne();
        res.json({ message: 'Unregistered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
