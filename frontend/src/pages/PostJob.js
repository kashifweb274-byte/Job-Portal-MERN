import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Briefcase, Building2, MapPin, DollarSign, FileText, Loader2 } from 'lucide-react';

const PostJob = () => {
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        jobType: 'Full-time',
        salary: '',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            // 1. LocalStorage se token nikalo
            const token = localStorage.getItem('token');
            
            // 2. Agar token nahi hai, toh login page par bhejo
            if (!token) {
                alert("Please login first to post a job!");
                navigate('/login');
                return; // Code yahin ruk jayega
            }

            // 3. Token ko Headers mein daal kar request bhejo
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            // Dhyan de: Agar package.json mein proxy set hai, toh http://localhost:5000 likhne ki zaroorat nahi.
            await axios.post('/api/jobs', formData, config);
            
            alert('Job Posted Successfully!');
            navigate('/'); 
        } catch (err) {
            console.error(err);
            // Error handling ko thoda behtar banaya
            alert('Failed to post job: ' + (err.response?.data?.message || 'Server Error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-12 px-6">
            <div className="max-w-3xl mx-auto">
                <Link to="/" className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 mb-8 transition-all">
                    <ArrowLeft size={20} /> Back to Dashboard
                </Link>

                <div className="bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100">
                    <div className="mb-10">
                        <h1 className="text-4xl font-extrabold text-slate-950 mb-2 tracking-tight">Post a New Opening</h1>
                        <p className="text-slate-500 font-medium">Fill in the details below to find the perfect talent for your team.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Job Title */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Job Title</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-4 top-4 text-slate-400" size={20} />
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Senior React Developer"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-indigo-500 transition-all font-medium text-slate-800"
                                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Company Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Company Name</label>
                                <div className="relative">
                                    <Building2 className="absolute left-4 top-4 text-slate-400" size={20} />
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Microsoft"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-indigo-500 transition-all font-medium text-slate-800"
                                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Location */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-4 text-slate-400" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Bangalore or Remote"
                                        className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-indigo-500 transition-all font-medium text-slate-800"
                                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Job Type */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Job Type</label>
                                <select 
                                    className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-indigo-500 transition-all font-bold text-slate-700 h-[58px]"
                                    onChange={(e) => setFormData({...formData, jobType: e.target.value})}
                                >
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Remote">Remote</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Internship">Internship</option>
                                </select>
                            </div>

                            {/* Salary */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Salary Range</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-4 text-slate-400" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="e.g. $80k - $100k"
                                        className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-indigo-500 transition-all font-medium text-slate-800"
                                        onChange={(e) => setFormData({...formData, salary: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Job Description</label>
                            <div className="relative">
                                <FileText className="absolute left-4 top-4 text-slate-400" size={20} />
                                <textarea 
                                    rows="5"
                                    placeholder="Describe the roles, responsibilities, and perks..."
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-indigo-500 transition-all font-medium text-slate-800 resize-none"
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    required
                                ></textarea>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-slate-950 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all text-lg flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 disabled:opacity-70"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : "Publish Job Posting"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PostJob;