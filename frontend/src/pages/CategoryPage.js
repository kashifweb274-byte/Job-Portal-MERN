import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Briefcase, Building2, IndianRupee } from 'lucide-react';

const CategoryPage = () => {
    const { type } = useParams(); 
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/jobs`)
            .then(res => {
                // Filter logic: URL param ko jobType format se match karna
                const filtered = res.data.filter(job => 
                    job.jobType.toLowerCase() === type.toLowerCase().replace('-', ' ')
                );
                setJobs(filtered);
            })
            .catch(err => console.error(err));
    }, [type]);

    return (
        <div className="min-h-screen bg-[#f8fafc] py-16 px-6">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-extrabold text-slate-900 mb-10 capitalize tracking-tight">
                    {type.replace('-', ' ')} Jobs
                </h2>
                
                {jobs.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
                        <p className="text-slate-500 font-medium">No jobs found in this category.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {jobs.map(job => (
                            <div key={job._id} className="bg-white border border-slate-200/80 rounded-[2rem] p-7 hover:shadow-xl transition-all duration-300 hover:border-indigo-200">
                                <div className="flex items-center gap-4 mb-5">
                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-slate-200">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900">{job.title}</h3>
                                        <p className="text-slate-500 text-sm font-medium">{job.company}</p>
                                    </div>
                                </div>
                                
                                <div className="flex flex-wrap gap-2 mb-6">
                                    <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
                                        <Briefcase size={14} /> {job.jobType}
                                    </span>
                                    <span className="bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                                        <MapPin size={14} /> {job.location}
                                    </span>
                                    {job.salary && (
                                        <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
                                            <IndianRupee size={14} /> {job.salary}
                                        </span>
                                    )}
                                </div>

                                <Link to={`/job/${job._id}`}>
                                    <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 transition-all">
                                        Apply Now
                                    </button>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;