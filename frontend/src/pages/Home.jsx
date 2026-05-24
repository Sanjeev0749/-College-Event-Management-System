import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Calendar, Users, MapPin, Clock, X } from 'lucide-react';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    // Modal State
    const [selectedEventId, setSelectedEventId] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [regData, setRegData] = useState({ registerNumber: '', studentClass: '', phoneNumber: '', selectedSport: '' });
    const [regError, setRegError] = useState('');

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/events');
                setEvents(data);
            } catch (error) {
                console.error('Error fetching events', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const openModal = (eventId) => {
        if (!user) return alert('Please login to register');
        const event = events.find(e => e._id === eventId);
        setSelectedEventId(eventId);
        setSelectedEvent(event);
        setRegError('');
        setRegData({ registerNumber: '', studentClass: '', phoneNumber: '', selectedSport: '' });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!user) return alert('Please login to register');

        // Validate sport selection for sports events
        if (selectedEvent?.category === 'sports' && !regData.selectedSport) {
            setRegError('Please select a sport');
            return;
        }

        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`http://localhost:5000/api/registrations/${selectedEventId}`, regData, config);
            alert('Successfully registered!');
            setSelectedEventId(null);
            setSelectedEvent(null);
        } catch (error) {
            setRegError(error.response?.data?.message || 'Error registering');
        }
    };

    return (
        <div className="space-y-12 pb-12">
            <div className="text-center max-w-4xl mx-auto space-y-6 py-20 animate-fade-in-up">
                <div className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-2 rounded-full border border-primary/20 mb-4">
                    <span className="text-primary font-bold text-sm tracking-wider">KSR COLLEGE OF ENGINEERING</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-600 to-accent leading-tight">
                    Campus Events Hub
                </h1>
                <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
                    Discover, register, and participate in exciting events happening at KSR College
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                    <div className="glass-light px-6 py-3 rounded-xl shadow-lg border border-gray-200">
                        <div className="text-2xl font-bold text-primary">50+</div>
                        <div className="text-xs text-gray-600 font-medium">Events</div>
                    </div>
                    <div className="glass-light px-6 py-3 rounded-xl shadow-lg border border-gray-200">
                        <div className="text-2xl font-bold text-accent">1000+</div>
                        <div className="text-xs text-gray-600 font-medium">Students</div>
                    </div>
                    <div className="glass-light px-6 py-3 rounded-xl shadow-lg border border-gray-200">
                        <div className="text-2xl font-bold text-secondary">20+</div>
                        <div className="text-xs text-gray-600 font-medium">Departments</div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-end mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Upcoming Events</h2>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 glass rounded-3xl">
                    <Calendar className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h3 className="text-xl font-medium text-gray-600">No events found</h3>
                    <p className="text-gray-500">Check back later for new campus activities.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => {
                        // Sample images based on category
                        const getCategoryImage = (category) => {
                            const images = {
                                sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
                                cultural: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop',
                                technical: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
                                academic: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
                                other: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop'
                            };
                            return images[category] || images.other;
                        };

                        const eventImage = event.imageUrl || getCategoryImage(event.category);

                        return (
                        <div key={event._id} className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.4)] border border-gray-200 flex flex-col h-full group">
                            <div className="h-48 relative overflow-hidden">
                                <img 
                                    src={eventImage} 
                                    alt={event.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-md">
                                    {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </div>
                                {event.category && (
                                    <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white shadow-md capitalize">
                                        {event.category}
                                    </div>
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{event.title}</h3>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-grow">{event.description}</p>

                                <div className="space-y-2 mb-6">
                                    <div className="flex items-center text-sm text-gray-600 gap-2">
                                        <MapPin size={16} className="text-accent" />
                                        <span className="truncate">{event.location}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600 gap-2">
                                        <Clock size={16} className="text-secondary" />
                                        <span>{new Date(event.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-gray-200 mt-auto">
                                    <div className="text-xs text-gray-500 font-medium">
                                        By: {event.organizerId ? event.organizerId.name : 'College'}
                                    </div>
                                    <button
                                        onClick={() => openModal(event._id)}
                                        className="bg-gradient-to-r from-primary to-accent hover:from-indigo-600 hover:to-amber-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-primary/20"
                                    >
                                        Register
                                    </button>
                                </div>
                            </div>
                        </div>
                        );
                    })}
                </div>
            )}

            {/* Registration Modal */}
            {selectedEventId && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="glass rounded-2xl p-6 w-full max-w-md shadow-2xl relative animate-fade-in-up border border-gray-200">
                        <button
                            onClick={() => {
                                setSelectedEventId(null);
                                setSelectedEvent(null);
                            }}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
                        >
                            <X size={24} />
                        </button>

                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Complete Registration</h3>
                        <p className="text-gray-600 text-sm mb-6">Please provide your details to secure your spot.</p>

                        {regError && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm border border-red-200">{regError}</div>}

                        <form onSubmit={handleRegister} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Register Number (8 Digits)</label>
                                <input
                                    type="text"
                                    required
                                    minLength="8"
                                    maxLength="8"
                                    pattern="\d{8}"
                                    title="Register number must be exactly 8 digits"
                                    value={regData.registerNumber}
                                    onChange={(e) => setRegData({ ...regData, registerNumber: e.target.value.replace(/\D/g, '') })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                    placeholder="e.g. 12345678"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Class/Section</label>
                                <input
                                    type="text"
                                    required
                                    value={regData.studentClass}
                                    onChange={(e) => setRegData({ ...regData, studentClass: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                    placeholder="e.g. CSE-A 3rd Year"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (10 Digits)</label>
                                <input
                                    type="tel"
                                    required
                                    minLength="10"
                                    maxLength="10"
                                    pattern="\d{10}"
                                    title="Phone number must be exactly 10 digits"
                                    value={regData.phoneNumber}
                                    onChange={(e) => setRegData({ ...regData, phoneNumber: e.target.value.replace(/\D/g, '') })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                    placeholder="e.g. 9876543210"
                                />
                            </div>

                            {selectedEvent?.category === 'sports' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Sport <span className="text-red-500">*</span></label>
                                    <select
                                        required
                                        value={regData.selectedSport}
                                        onChange={(e) => setRegData({ ...regData, selectedSport: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 focus:ring-2 focus:ring-primary/50 outline-none"
                                    >
                                        <option value="">-- Choose a Sport --</option>
                                        <option value="Cricket">Cricket</option>
                                        <option value="Football">Football</option>
                                        <option value="Volleyball">Volleyball</option>
                                        <option value="Basketball">Basketball</option>
                                        <option value="Badminton">Badminton</option>
                                        <option value="Table Tennis">Table Tennis</option>
                                        <option value="Athletics">Athletics</option>
                                        <option value="Kabaddi">Kabaddi</option>
                                    </select>
                                </div>
                            )}

                            <div className="pt-4">
                                <button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:from-indigo-600 hover:to-amber-600 text-white font-medium py-3 rounded-xl shadow-lg shadow-primary/20 transition-all">
                                    Confirm Registration
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Home;
