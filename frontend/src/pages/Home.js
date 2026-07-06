import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Search, MapPin, DollarSign, ArrowRight } from 'lucide-react';
// Buggy ReactTyped import yahan se hata diya gaya hai

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [failedLogos, setFailedLogos] = useState({});

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/jobs');
                setJobs(res.data);
            } catch (err) {
                console.error("Error fetching jobs:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter(job => 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        job.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getAvatarBg = (name) => {
        const colors = ['bg-indigo-100 text-indigo-700', 'bg-emerald-100 text-emerald-700', 'bg-blue-100 text-blue-700', 'bg-purple-100 text-purple-700', 'bg-amber-100 text-amber-700'];
        const index = name ? name.length % colors.length : 0;
        return colors[index];
    };

    const getCompanyDomain = (companyName) => {
        if (!companyName) return 'google.com';
        const name = companyName.toLowerCase().trim();
        const domainMap = { 'google': 'google.com', 'microsoft': 'microsoft.com', 'apple': 'apple.com', 'amazon': 'amazon.com', 'netflix': 'netflix.com', 'meta': 'meta.com', 'tcs': 'tcs.com', 'hubspot': 'hubspot.com', 'adobe': 'adobe.com', 'ibm': 'ibm.com', 'oracle': 'oracle.com', 'jpmorgan': 'jpmorgan_chase.com', 'shopify': 'shopify.com', 'medium': 'medium.com', 'salesforce': 'salesforce.com', 'infosys': 'infosys.com', 'spotify': 'spotify.com', 'cisco': 'cisco.com', 'wipro': 'wipro.com', 'zoho': 'zoho.com', 'aramco': 'aramco.com', 'etisalat': 'etisalat.ae', 'qatarenergy': 'qatarenergy.qa', 'openai': 'openai.com', 'hsbc': 'hsbc.com' };
        return domainMap[name] || `${name.replace(/\s/g, '')}.com`;
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            {/* HERO SECTION */}
            <div className="relative py-24 px-6 text-center overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10"></div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-slate-950 mb-6 tracking-tight">
                    Find your next <br /> 
                    <span className="text-indigo-600">
                        dream job
                    </span>
                </h1>
                <p className="text-lg text-slate-500 mb-10 max-w-xl mx-auto font-medium">
                    Discover thousands of verified job openings from top companies worldwide.
                </p>

                <div className="max-w-xl mx-auto bg-white p-2 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center transition-all">
                    <Search className="text-slate-400 ml-5" size={22} />
                    <input 
                        type="text" 
                        placeholder="Search by title or company..." 
                        className="w-full px-4 py-4 outline-none text-slate-800 font-medium bg-transparent"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="bg-slate-950 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-600 transition-all flex items-center gap-2">
                        Search <ArrowRight size={18}/>
                    </button>
                </div>
            </div>

            {/* MARQUEE SECTION */}
            <div className="py-12 border-y border-slate-100 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by industry leaders</p>
                    <div className="flex w-full overflow-hidden">
                        <div className="flex animate-marquee gap-12 md:gap-20 whitespace-nowrap">
                            {[
                                { name: 'Google', color: 'text-blue-500' },
                                { name: 'Microsoft', color: 'text-orange-500' },
                                { name: 'Amazon', color: 'text-yellow-500' },
                                { name: 'Meta', color: 'text-blue-600' },
                                { name: 'Netflix', color: 'text-red-600' },
                                { name: 'Shopify', color: 'text-emerald-500' },
                                { name: 'Salesforce', color: 'text-blue-400' },
                                { name: 'Adobe', color: 'text-red-500' }
                            ].map((c) => (
                                <span key={c.name} className={`text-xl md:text-2xl font-black ${c.color} opacity-90 cursor-default`}>{c.name}</span>
                            ))}
                            {[
                                { name: 'Google', color: 'text-blue-500' },
                                { name: 'Microsoft', color: 'text-orange-500' },
                                { name: 'Amazon', color: 'text-yellow-500' },
                                { name: 'Meta', color: 'text-blue-600' },
                                { name: 'Netflix', color: 'text-red-600' },
                                { name: 'Shopify', color: 'text-emerald-500' },
                                { name: 'Salesforce', color: 'text-blue-400' },
                                { name: 'Adobe', color: 'text-red-500' }
                            ].map((c) => (
                                <span key={`${c.name}-dup`} className={`text-xl md:text-2xl font-black ${c.color} opacity-90 cursor-default`}>{c.name}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* RECOMMENDED JOBS */}
            <div className="max-w-6xl mx-auto px-6 py-24">
                <h2 className="text-3xl font-extrabold text-slate-950 mb-10">
                    {searchQuery ? `Results for "${searchQuery}"` : "Recommended Jobs"}
                </h2>
                
                {filteredJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredJobs.map(job => (
                            <div key={job._id} className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 overflow-hidden shrink-0">
                                            {!failedLogos[job._id] ? (
                                                <img 
                                                    src={`https://www.google.com/s2/favicons?sz=128&domain=${getCompanyDomain(job.company)}`} 
                                                    alt={job.company} 
                                                    className="w-10 h-10 object-contain rounded-md"
                                                    onError={() => setFailedLogos(prev => ({ ...prev, [job._id]: true }))}
                                                />
                                            ) : (
                                                <div className={`flex items-center justify-center w-full h-full font-bold text-xl ${getAvatarBg(job.company)}`}>
                                                    {job.company ? job.company.charAt(0).toUpperCase() : 'J'}
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-xl text-slate-950 line-clamp-1">{job.title}</h3>
                                            <p className="text-slate-500 text-sm font-medium">{job.company}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{job.jobType || 'Full-time'}</span>
                                        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"><MapPin size={12} /> {job.location || 'Remote'}</span>
                                        <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-0.5"><DollarSign size={12} /> {job.salary || 'Competitive'}</span>
                                    </div>
                                </div>
                                <Link to={`/job/${job._id}`} className="w-full block text-center bg-slate-950 text-white py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all">
                                    View Details
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-100">
                        <p className="text-xl text-slate-500 font-medium">No jobs found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;