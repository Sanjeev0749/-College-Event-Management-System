import { Calendar, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="glass border-t border-gray-200/50 mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl shadow-lg shadow-primary/20">
                                <Calendar className="text-white" size={24} />
                            </div>
                            <div>
                                <div className="font-bold text-gray-800 text-lg">KSR COLLEGE</div>
                                <div className="text-xs text-gray-600">Event Management</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600">
                            Your gateway to exciting campus events and activities at KSR College of Engineering.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="text-gray-600 hover:text-primary transition-colors">Browse Events</Link></li>
                            <li><Link to="/dashboard" className="text-gray-600 hover:text-primary transition-colors">Dashboard</Link></li>
                            <li><Link to="/login" className="text-gray-600 hover:text-primary transition-colors">Login</Link></li>
                            <li><Link to="/register" className="text-gray-600 hover:text-primary transition-colors">Register</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Contact Info</h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li className="flex items-start gap-2">
                                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                                <span>KSR College of Engineering, Tiruchengode, Tamil Nadu</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={16} className="text-primary flex-shrink-0" />
                                <span>+91 4288 274741</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail size={16} className="text-primary flex-shrink-0" />
                                <span>info@ksrce.ac.in</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">About KSR</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            KSR College of Engineering is committed to providing quality education and fostering innovation through various academic and extracurricular activities.
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-200 mt-8 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} KSR College of Engineering. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
