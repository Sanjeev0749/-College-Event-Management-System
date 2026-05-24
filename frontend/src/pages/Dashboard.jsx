import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { Calendar, Users, MapPin, CheckCircle, XCircle, Clock } from 'lucide-react';

const StudentDashboard = ({ user }) => {
    const [myEvents, setMyEvents] = useState([]);

    useEffect(() => {
        const fetchMyEvents = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/registrations/my-events/all', config);
                setMyEvents(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchMyEvents();
    }, [user]);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">My Registered Events</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myEvents.map((reg) => (
                    <div key={reg._id} className="glass p-6 rounded-2xl border border-gray-200 relative overflow-hidden group">
                        <div className={`absolute top-0 left-0 w-full h-1 ${reg.attended ? 'bg-secondary' : 'bg-primary'}`} />
                        <h3 className="font-bold text-lg mb-2 text-gray-800">{reg.eventId.title}</h3>
                        <div className="text-sm text-gray-600 space-y-1 mb-4">
                            <p className="flex items-center gap-2"><Calendar size={14} /> {new Date(reg.eventId.date).toLocaleDateString()}</p>
                            <p className="flex items-center gap-2"><MapPin size={14} /> {reg.eventId.location}</p>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4">
                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Status</span>
                            {reg.attended ? (
                                <span className="flex items-center gap-1 text-secondary text-sm font-bold bg-green-50 px-2 py-1 rounded-lg border border-green-200">
                                    <CheckCircle size={16} /> Attended
                                </span>
                            ) : (
                                <span className="flex items-center gap-1 text-amber-600 text-sm font-bold bg-amber-50 px-2 py-1 rounded-lg border border-amber-200">
                                    <Clock size={16} /> Upcoming
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// Simple placeholder for StudentDashboard since Clock wasn't imported properly above. Let's fix that.
// (I will redefine it properly in the final code)

const AdminDashboard = ({ user }) => {
    const [events, setEvents] = useState([]);
    const [selectedEventRegs, setSelectedEventRegs] = useState(null);
    const [eventTitle, setEventTitle] = useState('');
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        capacity: '',
        category: 'other',
        imageUrl: ''
    });

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/events');
            setEvents(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchRegistrations = async (eventId, title) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get(`http://localhost:5000/api/registrations/event/${eventId}`, config);
            setSelectedEventRegs({ regs: data, title });
            setEventTitle(title);
        } catch (error) {
            console.error(error);
            alert('Failed to fetch registrations');
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const eventData = {
                ...formData,
                organizerId: user._id,
                capacity: parseInt(formData.capacity) || 0
            };
            await axios.post('http://localhost:5000/api/events', eventData, config);
            alert('Event created successfully!');
            setShowCreateForm(false);
            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                capacity: '',
                category: 'other',
                imageUrl: ''
            });
            fetchEvents();
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating event');
        }
    };

    const handleUpdateEvent = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const eventData = {
                ...formData,
                capacity: parseInt(formData.capacity) || 0
            };
            await axios.put(`http://localhost:5000/api/events/${editingEvent._id}`, eventData, config);
            alert('Event updated successfully!');
            setEditingEvent(null);
            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                capacity: '',
                category: 'other',
                imageUrl: ''
            });
            fetchEvents();
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating event');
        }
    };

    const handleDeleteEvent = async (eventId, eventTitle) => {
        if (window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/events/${eventId}`, config);
                alert('Event deleted successfully!');
                fetchEvents();
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting event');
            }
        }
    };

    const startEdit = (event) => {
        setEditingEvent(event);
        setFormData({
            title: event.title,
            description: event.description,
            date: new Date(event.date).toISOString().slice(0, 16),
            location: event.location,
            capacity: event.capacity.toString(),
            category: event.category || 'other',
            imageUrl: event.imageUrl || ''
        });
    };

    if (selectedEventRegs) {
        return (
            <div className="space-y-6 animate-fade-in-up">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Registration List: {eventTitle}</h2>
                    <button
                        onClick={() => setSelectedEventRegs(null)}
                        className="text-gray-600 hover:text-gray-800 font-medium"
                    >
                        &larr; Back to Events
                    </button>
                </div>

                <div className="glass rounded-2xl overflow-hidden border border-gray-200">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600 font-medium">
                                <th className="py-4 px-6">Name</th>
                                <th className="py-4 px-6">Email</th>
                                <th className="py-4 px-6">Reg. Number</th>
                                <th className="py-4 px-6">Class/Section</th>
                                <th className="py-4 px-6">Phone</th>
                                <th className="py-4 px-6">Sport</th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedEventRegs.regs.map((reg) => (
                                <tr key={reg._id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-6 font-medium text-gray-800">{reg.studentId?.name || 'Unknown'}</td>
                                    <td className="py-4 px-6 text-gray-600">{reg.studentId?.email || 'N/A'}</td>
                                    <td className="py-4 px-6 text-gray-600 font-mono">{reg.registerNumber}</td>
                                    <td className="py-4 px-6 text-gray-600">{reg.studentClass}</td>
                                    <td className="py-4 px-6 text-gray-600">{reg.phoneNumber}</td>
                                    <td className="py-4 px-6">
                                        {reg.selectedSport ? (
                                            <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                                                {reg.selectedSport}
                                            </span>
                                        ) : (
                                            <span className="text-gray-400 text-xs">N/A</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {selectedEventRegs.regs.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center text-gray-500">No registrations yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Admin Control Panel</h2>
                <button 
                    onClick={() => setShowCreateForm(true)}
                    className="bg-gradient-to-r from-primary to-accent hover:from-indigo-600 hover:to-amber-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-primary/20 transition-all text-sm font-medium flex items-center gap-2"
                >
                    <Calendar size={18} />
                    Create New Event
                </button>
            </div>

            {/* Create/Edit Event Form */}
            {(showCreateForm || editingEvent) && (
                <div className="glass p-6 rounded-2xl border border-gray-200">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        {editingEvent ? 'Edit Event' : 'Create New Event'}
                    </h3>
                    <form onSubmit={editingEvent ? handleUpdateEvent : handleCreateEvent} className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({...formData, title: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                placeholder="Enter event title"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({...formData, category: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                            >
                                <option value="sports">Sports</option>
                                <option value="cultural">Cultural</option>
                                <option value="technical">Technical</option>
                                <option value="academic">Academic</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                rows="3"
                                placeholder="Enter event description"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
                            <input
                                type="datetime-local"
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({...formData, date: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input
                                type="text"
                                required
                                value={formData.location}
                                onChange={(e) => setFormData({...formData, location: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                placeholder="Enter event location"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity (0 = Unlimited)</label>
                            <input
                                type="number"
                                min="0"
                                value={formData.capacity}
                                onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                placeholder="Enter capacity"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
                            <input
                                type="url"
                                value={formData.imageUrl}
                                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                placeholder="https://example.com/image.jpg"
                            />
                        </div>
                        <div className="md:col-span-2 flex gap-4">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-primary to-accent hover:from-indigo-600 hover:to-amber-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-primary/20 transition-all font-medium"
                            >
                                {editingEvent ? 'Update Event' : 'Create Event'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowCreateForm(false);
                                    setEditingEvent(null);
                                    setFormData({
                                        title: '',
                                        description: '',
                                        date: '',
                                        location: '',
                                        capacity: '',
                                        category: 'other',
                                        imageUrl: ''
                                    });
                                }}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl transition-all font-medium"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Events Table */}
            <div className="glass rounded-2xl overflow-hidden border border-gray-200">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600 font-medium">
                            <th className="py-4 px-6">Event Title</th>
                            <th className="py-4 px-6">Category</th>
                            <th className="py-4 px-6">Date</th>
                            <th className="py-4 px-6">Location</th>
                            <th className="py-4 px-6">Capacity</th>
                            <th className="py-4 px-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((evt) => (
                            <tr key={evt._id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                                <td className="py-4 px-6 font-medium text-gray-800">{evt.title}</td>
                                <td className="py-4 px-6">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                        evt.category === 'sports' ? 'bg-blue-100 text-blue-800' :
                                        evt.category === 'cultural' ? 'bg-purple-100 text-purple-800' :
                                        evt.category === 'technical' ? 'bg-green-100 text-green-800' :
                                        evt.category === 'academic' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                        {evt.category || 'other'}
                                    </span>
                                </td>
                                <td className="py-4 px-6 text-gray-600">{new Date(evt.date).toLocaleDateString()}</td>
                                <td className="py-4 px-6 text-gray-600">{evt.location}</td>
                                <td className="py-4 px-6 text-gray-600">{evt.capacity || 'Unlimited'}</td>
                                <td className="py-4 px-6 text-right space-x-2">
                                    <button
                                        onClick={() => fetchRegistrations(evt._id, evt.title)}
                                        className="text-sm font-medium text-primary hover:underline"
                                    >
                                        View Registrations
                                    </button>
                                    <button
                                        onClick={() => startEdit(evt)}
                                        className="text-sm font-medium text-secondary hover:underline"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteEvent(evt._id, evt.title)}
                                        className="text-sm font-medium text-red-600 hover:underline"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {events.length === 0 && (
                            <tr>
                                <td colSpan="6" className="py-8 text-center text-gray-500">No events exist. Create one above.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const OrganizerDashboard = ({ user }) => {
    // Simplistic organizer view
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Organizer Overview</h2>
            <div className="glass p-8 text-center rounded-2xl border border-gray-100">
                <p className="text-gray-500">Select an assigned event to manage attendance.</p>
            </div>
        </div>
    )
}


const Dashboard = () => {
    const { user, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    if (loading || !user) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="animate-fade-in-up">
            <div className="mb-8 p-8 glass rounded-2xl flex items-center justify-between border-l-4 border-l-primary shadow-lg border border-gray-200">
                <div>
                    <div className="text-sm font-semibold text-primary mb-1 tracking-wide">KSR COLLEGE PORTAL</div>
                    <h1 className="text-3xl font-bold text-gray-800">Welcome, {user.name}</h1>
                    <p className="text-gray-600 mt-1 capitalize flex items-center gap-2">
                        <span className="inline-block w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                        {user.role} Dashboard
                    </p>
                </div>
                <div className="hidden md:block">
                    <div className="bg-gradient-to-br from-primary to-accent p-4 rounded-2xl shadow-lg shadow-primary/20">
                        <Calendar className="text-white" size={40} />
                    </div>
                </div>
            </div>

            {user.role === 'student' && <StudentDashboard user={user} />}
            {user.role === 'admin' && <AdminDashboard user={user} />}
            {user.role === 'organizer' && <OrganizerDashboard user={user} />}
        </div>
    );
};

export default Dashboard;
