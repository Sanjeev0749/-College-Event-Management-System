import express from 'express';
import Event from '../models/Event.js';
import { protect, admin, organizerOrAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/events
// @desc    Get all events
// @access  Public (students can view)
router.get('/', async (req, res) => {
    try {
        const events = await Event.find({}).populate('organizerId', 'name email');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/events/:id
// @desc    Get event by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('organizerId', 'name email');
        if (event) {
            res.json(event);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/events
// @desc    Create an event
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    const { title, description, date, location, organizerId, capacity, category, imageUrl } = req.body;

    try {
        const event = new Event({
            title,
            description,
            date,
            location,
            organizerId,
            capacity,
            category: category || 'other',
            imageUrl: imageUrl || ''
        });

        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/events/:id
// @desc    Update an event
// @access  Private/Organizer or Admin
router.put('/:id', protect, organizerOrAdmin, async (req, res) => {
    const { title, description, date, location, capacity, category, imageUrl } = req.body;

    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            // If organizer, ensure they own it
            if (req.user.role === 'organizer' && event.organizerId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Not authorized to update this event' });
            }

            event.title = title || event.title;
            event.description = description || event.description;
            event.date = date || event.date;
            event.location = location || event.location;
            event.capacity = capacity !== undefined ? capacity : event.capacity;
            event.category = category || event.category;
            event.imageUrl = imageUrl !== undefined ? imageUrl : event.imageUrl;

            const updatedEvent = await event.save();
            res.json(updatedEvent);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/events/:id
// @desc    Delete an event
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            await event.deleteOne();
            res.json({ message: 'Event removed' });
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
