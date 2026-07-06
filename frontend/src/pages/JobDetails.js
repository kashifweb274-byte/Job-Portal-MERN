import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, ArrowLeft, CheckCircle } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [logoError, setLogoError] = useState(false);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/jobs/${id}`)
            .then(res => {
                setJob(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const getAvatarBg = (name) => {
        const colors = ['bg-indigo-100 text-indigo-700', 'bg-emerald-100 text-emerald-700', 'bg-blue-100 text-blue-700', 'bg-purple-100 text-purple-700', 'bg-amber-100 text-amber-700'];
        const index = name ? name.length % colors.length : 0;
        return colors[index];
    };

    const getCompanyDomain = (companyName) => {
        if (!companyName) return 'google.com';
        const name = companyName.toLowerCase().trim();
        
        const domainMap = {
            'google': 'google.com', 'microsoft': 'microsoft.com', 'apple': 'apple.com',
            'amazon': 'amazon.com', 'netflix': 'netflix.com', 'meta': 'meta.com',
            'tcs': 'tcs.com', 'hubspot': 'hubspot.com', 'adobe': 'adobe.com',
            'ibm': 'ibm.com', 'oracle': 'oracle.com', 'jpmorgan': 'jpmorgan_chase.com',
            'jp morgan': 'jpmorgan.com', 'shopify': 'shopify.com', 'medium': 'medium.com',
            'salesforce': 'salesforce.com', 'infosys': 'infosys.com',
            'spotify': 'spotify.com',
            'cisco': 'cisco.com', 'wipro': 'wipro.com', 'zoho': 'zoho.com'
        };

        return domainMap[name] || `${name.replace(/\s/g, '')}.com`;
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center animate-pulse text-indigo-600 font-bold">Loading...</div>;
    if (!job) return <div className="text-center mt-20 text-red-500 font-bold">Job not found!</div>;

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-12 px-6">
            <div className="max-w-4xl mx-auto">
                <Link to="/" className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 mb-8 transition-all">
                    <ArrowLeft size={20} /> Back to jobs
                </Link>

                <div className="bg-white/70 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-white">
                    <div className="flex items-center gap-6 mb-8">
                        
                        {/* Same Logo Logic as Home.js */}
                        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm border border-slate-100 overflow-hidden shrink-0">
                            {!logoError ? (
                                <img 
                                    src={`https://www.google.com/s2/favicons?sz=128&domain=${getCompanyDomain(job.company)}`} 
                                    alt={job.company} 
                                    className="w-12 h-12 object-contain rounded-md"
                                    onError={() => setLogoError(true)}
                                />
                            ) : (
                                <div className={`flex items-center justify-center w-full h-full font-bold text-3xl tracking-wider ${getAvatarBg(job.company)}`}>
                                    {job.company ? job.company.charAt(0).toUpperCase() : 'J'}
                                </div>
                            )}
                        </div>

                        <div>
                            <h1 className="text-4xl font-extrabold text-slate-950 mb-2">{job.title}</h1>
                            <p className="text-xl text-slate-500 font-medium">{job.company}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-10">
                        <span className="bg-indigo-50 text-indigo-700 px-5 py-2 rounded-full font-bold flex items-center gap-2"><MapPin size={18} /> {job.location || 'Remote'}</span>
                        <span className="bg-slate-100 text-slate-700 px-5 py-2 rounded-full font-bold flex items-center gap-2"><Clock size={18} /> {job.jobType || 'Full-time'}</span>
                        <span className="bg-emerald-50 text-emerald-700 px-5 py-2 rounded-full font-bold flex items-center gap-2"><DollarSign size={18} /> {job.salary || 'Competitive'}</span>
                    </div>

                    <div className="prose max-w-none text-slate-600 mb-10">
                        <h3 className="text-2xl font-bold text-slate-950 mb-4">About the role</h3>
                        <p className="text-lg leading-relaxed">{job.description || "Our team is looking for a talented professional to join us. We value innovation, collaboration, and continuous learning."}</p>
                    </div>

                    <div className="border-t border-slate-100 pt-8">
                        <h3 className="text-xl font-bold text-slate-950 mb-6">Requirements</h3>
                        <ul className="space-y-4">
                            {['Strong problem-solving mindset', 'Experience in modern tech stacks', 'Collaborative attitude'].map((req, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                    <CheckCircle className="text-indigo-600" size={20} /> {req}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 flex justify-end">
                    <button 
                        onClick={() => alert("Application Submitted Successfully!")}
                        className="bg-slate-950 text-white px-12 py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all text-lg shadow-lg shadow-indigo-100 hover:shadow-indigo-200"
                    >
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;