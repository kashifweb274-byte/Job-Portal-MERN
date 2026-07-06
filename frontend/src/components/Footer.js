import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react'; // 'Linkedin' ko import se hata diya

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 mt-auto relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="bg-indigo-600 text-white p-1.5 rounded-lg font-bold text-lg flex items-center justify-center w-8 h-8 shadow-sm">
                                J
                            </div>
                            <span className="text-xl font-extrabold text-slate-900 tracking-tight">JobPortal.</span>
                        </Link>
                        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                            Connecting top talent with the best companies worldwide. Build your career with us today.
                        </p>
                    </div>

                    {/* Developer Info */}
                    <div className="relative">
                        <h3 className="font-bold text-slate-900 mb-4 tracking-wide">Developed By</h3>
                        <div className="space-y-3 text-sm text-slate-500 font-medium">
                            <p className="font-bold text-slate-800">Kashif Mahmood</p>
                            <a href="mailto:kashifweb274@gmail.com" className="flex items-center gap-2 hover:text-indigo-600 transition-colors">
                                <Mail size={16} /> kashifweb274@gmail.com
                            </a>
                            <div className="flex items-center gap-2">
                                <MapPin size={16} /> New Delhi, India
                            </div>
                            
                            {/* FIX: Bina icon ke link, taaki koi error na aaye */}
                            <a 
                                href="https://www.linkedin.com/in/kashif-mahmood-b947902a7/" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-indigo-600 font-bold hover:underline transition-all block mt-2 z-[100] relative"
                            >
                                Visit LinkedIn Profile
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 tracking-wide">For Candidates</h3>
                        <ul className="space-y-3 text-sm text-slate-500 font-medium">
                            <li><Link to="/" className="hover:text-indigo-600 transition-colors">Browse Jobs</Link></li>
                            <li><Link to="/" className="hover:text-indigo-600 transition-colors">Salary Guide</Link></li>
                        </ul>
                    </div>

                    {/* Employers */}
                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 tracking-wide">For Employers</h3>
                        <ul className="space-y-3 text-sm text-slate-500 font-medium">
                            <li><Link to="/post-job" className="hover:text-indigo-600 transition-colors">Post a Job</Link></li>
                            <li><Link to="/" className="hover:text-indigo-600 transition-colors">Pricing Plans</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400 font-medium">
                    <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Built with MERN Stack</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;