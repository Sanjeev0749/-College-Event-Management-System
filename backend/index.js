import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

import authRoutes from './routes/auth.js';
import eventRoutes from './routes/events.js';
import registrationRoutes from './routes/registrations.js';

import User from './models/User.js';
import Event from './models/Event.js';

dotenv.config();
await connectDB();

const seedDB = async () => {
    try {
        const count = await Event.countDocuments();
        if (count === 0) {
            // Create the specific admin user
            let admin = await User.findOne({ email: 'sanjeev15229@gmail.com' });
            if (!admin) {
                admin = await User.create({
                    name: 'Sanjeev Admin',
                    email: 'sanjeev15229@gmail.com',
                    password: '12345678',
                    role: 'admin'
                });
            }

            // Also create a default admin for backup
            let defaultAdmin = await User.findOne({ email: 'admin@college.edu' });
            if (!defaultAdmin) {
                defaultAdmin = await User.create({
                    name: 'College Admin',
                    email: 'admin@college.edu',
                    password: 'password123',
                    role: 'admin'
                });
            }

            await Event.insertMany([
                {
                    title: 'Annual Dance Event',
                    description: 'Join us for the biggest dance competition of the year!',
                    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                    location: 'Main Auditorium',
                    organizerId: admin._id,
                    capacity: 500,
                    category: 'cultural',
                    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop'
                },
                {
                    title: 'Campus Singing Idol',
                    description: 'Showcase your vocal talent at the campus singing event.',
                    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
                    location: 'Open Air Theatre',
                    organizerId: admin._id,
                    capacity: 300,
                    category: 'cultural',
                    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop'
                },
                {
                    title: 'Inter-College Sports Meet',
                    description: 'Participate or cheer for your college in various sports events.',
                    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
                    location: 'College Sports Ground',
                    organizerId: admin._id,
                    capacity: 1000,
                    category: 'sports',
                    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop'
                },
                {
                    title: 'Tech Symposium 2024',
                    description: 'Annual technical symposium featuring coding competitions and tech talks.',
                    date: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
                    location: 'Computer Science Block',
                    organizerId: admin._id,
                    capacity: 200,
                    category: 'technical',
                    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop'
                }
            ]);
            console.log('Database seeded with admin user and default events! 🎵 🎤 🏃‍♂️ 💻');
        }
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

await seedDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);

// Basic Route for testing
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
