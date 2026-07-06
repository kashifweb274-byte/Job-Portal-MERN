import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            // Tumhare backend ka register endpoint
            await axios.post('http://localhost:5000/api/auth/register', { email, password });
            alert('Registration Successful! Now you can Login.');
            navigate('/login');
        } catch (err) {
            alert('Registration failed!');
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-slate-50">
            <form onSubmit={handleRegister} className="bg-white p-8 rounded-xl shadow-md space-y-4">
                <h2 className="text-xl font-bold">Register</h2>
                <input type="email" placeholder="Email" className="w-full p-2 border rounded" onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className="w-full p-2 border rounded" onChange={(e) => setPassword(e.target.value)} />
                <button className="w-full bg-indigo-600 text-white p-2 rounded">Register</button>
            </form>
        </div>
    );
};
export default Register;