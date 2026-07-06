import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function JobDetails() {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Warning fixed: setIsApplying ko hata diya gaya hai
    const [isApplying] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
                setJob(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching job details:", err);
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    if (loading) return <div className="p-10 text-center font-bold text-gray-500">Loading Job Details...</div>;
    if (!job) return <div className="p-10 text-center font-bold text-red-500">Job Not Found!</div>;

    return (
        <div className="p-10 max-w-4xl mx-auto bg-gray-50 min-h-screen">
            <Link to="/" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm mt-6 border">
                <h1 className="text-3xl font-black text-gray-900">{job.title}</h1>
                <p className="text-gray-500 text-lg font-semibold">{job.company} • {job.location}</p>
                <div className="mt-6">
                    <h2 className="font-bold text-lg text-gray-900">Job Description</h2>
                    <p className="text-gray-600 mt-2 leading-relaxed whitespace-pre-line">{job.description}</p>
                </div>
            </div>

            <form className="bg-white p-8 rounded-2xl shadow-sm mt-6 border">
                <h2 className="text-2xl font-bold mb-6">Apply for this position</h2>
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name" required className="border p-3 rounded-lg" />
                    <input type="email" placeholder="Email Address" required className="border p-3 rounded-lg" />
                </div>
                <div className="mt-4">
                    <label className="block text-sm font-bold mb-2">Resume / CV (PDF)</label>
                    <input type="file" accept=".pdf" className="w-full border p-2 rounded-lg" />
                </div>
                <button 
                    disabled={isApplying}
                    className="mt-6 bg-black hover:bg-blue-600 px-8 py-3 rounded-full font-bold text-white transition-all"
                >
                    Submit Application
                </button>
            </form>
        </div>
    );
}

export default JobDetails;