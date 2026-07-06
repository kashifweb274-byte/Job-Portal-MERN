import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 glass-effect">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                
                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-500/20">
                        J
                    </div>
                    <span className="text-xl font-extrabold text-slate-950 tracking-tight">JobPortal.</span>
                </Link>

                {/* Center Navigation Links (Hidden on small mobile screens) */}
                <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Find Jobs</Link>
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Companies</Link>
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Salaries</Link>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-5">
                    {/* Yahan /login route use hua hai */}
                    <Link 
                        to="/login" 
                        className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                        Sign In
                    </Link>
                    
                    {/* Yahan /post-job route exactly match kar raha hai App.js se */}
                    <Link 
                        to="/post-job" 
                        className="text-sm bg-slate-950 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-indigo-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                    >
                        Post a Job
                    </Link>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;