import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', {
                email,
                password
            });

            console.log("Login Response:", res.data);

            // JWT Token Save
            localStorage.setItem('adminToken', res.data.token);

            // Login Status Save
            localStorage.setItem('isLoggedIn', 'true');

            alert("Login Successful!");

            navigate('/');
        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message || 'Login Failed'
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6">
            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 w-full max-w-md">
                <h2 className="text-3xl font-black text-gray-900 mb-2">
                    Admin Login
                </h2>

                <p className="text-gray-500 mb-8 font-medium">
                    Welcome back, please enter your details.
                </p>

                {error && (
                    <p className="text-red-500 mb-4">{error}</p>
                )}

                <form onSubmit={handleLogin} className="space-y-6">

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 ring-blue-500/20 transition-all"
                            placeholder="Enter Email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 ring-blue-500/20 transition-all"
                            placeholder="Enter Password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-black hover:bg-blue-600 text-white py-4 rounded-xl font-bold transition-all shadow-md"
                    >
                        Login
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Login;