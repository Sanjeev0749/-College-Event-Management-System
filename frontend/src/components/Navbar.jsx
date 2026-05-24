import { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Calendar, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsOpen(false);
    };

    const NavLink = ({ to, children }) => {
        const isActive = location.pathname === to;
        return (
            <Link
                to={to}
                onClick={() => setIsOpen(false)}
                className={`${isActive ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'} transition-colors duration-200 flex items-center gap-2`}
            >
                {children}
            </Link>
        );
    };

    return (
        <nav className="fixed w-full z-50 glass border-b border-gray-200/50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/30 transition-all">
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-gray-800 leading-tight">KSR COLLEGE</span>
                            <span className="text-xs text-gray-600 font-medium">Event Management</span>
                        </div>
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        <NavLink to="/">Browse</NavLink>

                        {user ? (
                            <>
                                <NavLink to="/dashboard">Dashboard</NavLink>
                                <div className="flex items-center gap-4 text-sm font-medium">
                                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20 flex items-center gap-2">
                                        <User size={16} /> {user.name} ({user.role})
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition-colors"
                                    >
                                        <LogOut size={18} /> Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-gray-700 hover:text-primary font-medium transition-colors">Log in</Link>
                                <Link to="/register" className="bg-gradient-to-r from-primary to-accent hover:from-indigo-600 hover:to-amber-600 text-white px-5 py-2 rounded-xl transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-0.5">
                                    Sign up
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-primary focus:outline-none">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-gray-200/50 absolute w-full shadow-xl">
                    <div className="px-4 py-4 auto gap-4 flex flex-col space-y-4">
                        <NavLink to="/">Browse Events</NavLink>
                        {user ? (
                            <>
                                <NavLink to="/dashboard">Dashboard</NavLink>
                                <hr className="border-gray-200" />
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 text-sm">Signed in as {user.name}</span>
                                    <button onClick={handleLogout} className="text-red-500 flex items-center gap-1 font-medium"><LogOut size={16} /> Logout</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <hr className="border-gray-200" />
                                <Link to="/login" onClick={() => setIsOpen(false)} className="text-center text-gray-700 block w-full">Log in</Link>
                                <Link to="/register" onClick={() => setIsOpen(false)} className="bg-gradient-to-r from-primary to-accent text-white text-center rounded-xl py-2 w-full block">Sign up</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
