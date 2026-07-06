import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2 } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Proxy setup hone ki wajah se direct path use kar rahe hain
            const res = await axios.post('/api/auth/login', formData);
            
            // JWT Token ko localStorage mein save karein
            localStorage.setItem('token', res.data.token);
            
            alert('Login Successful!');
            navigate('/'); // Home page par redirect karein
            window.location.reload(); // Navbar update karne ke liye refresh
        } catch (err) {
            alert(err.response?.data?.message || 'Login Failed. Check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,112,184,0.07)] border border-slate-100 w-full max-w-md">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-slate-950 mb-2">Welcome Back</h2>
                    <p className="text-slate-500 font-medium">Sign in to manage your jobs and applications.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="relative">
                        <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input 
                            type="email" 
                            placeholder="Email Address" 
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-xl border border-transparent focus:border-indigo-500 outline-none transition-all"
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-xl border border-transparent focus:border-indigo-500 outline-none transition-all"
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-slate-950 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : "Sign In"}
                    </button>
                </form>

                <p className="text-center text-slate-500 mt-8 font-medium">
                    Don't have an account? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;