import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav className="fixed w-full top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-600 text-white p-2 rounded-xl font-bold text-xl flex items-center justify-center w-10 h-10 shadow-sm">
                            J
                        </div>
                        <Link to="/" className="text-2xl font-extrabold text-slate-900 tracking-tight">
                            JobPortal.
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-10">
                        <Link to="/" className="text-slate-500 hover:text-slate-950 font-semibold transition-colors">Find Jobs</Link>
                        <Link to="/" className="text-slate-500 hover:text-slate-950 font-semibold transition-colors">Companies</Link>
                        <Link to="/" className="text-slate-500 hover:text-slate-950 font-semibold transition-colors">Salaries</Link>
                    </div>

                    <div className="flex items-center space-x-5">
                        {token ? (
                            <>
                                <Link to="/post-job" className="text-slate-900 font-semibold hover:text-indigo-600 transition-colors hidden sm:block">
                                    Post a Job
                                </Link>
                                <button 
                                    onClick={handleLogout}
                                    className="bg-slate-100 text-slate-900 px-6 py-2.5 rounded-xl font-bold hover:bg-slate-200 transition-all"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-slate-500 hover:text-slate-900 font-semibold transition-colors hidden sm:block">
                                    Sign In
                                </Link>
                                <Link to="/login" className="bg-slate-950 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300">
                                    Post a Job
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;