import React from 'react';
import { Link } from 'react-router-dom';
import bg from '../assets/bg.jpeg';

const Login = () => {
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="absolute inset-0 bg-black opacity-40"></div>

            <div className="relative z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
                <h2 className="text-4xl font-bold text-center text-white mb-8">Login</h2>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-white/10 border border-gray-300/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 bg-white/10 border border-gray-300/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center text-gray-300 cursor-pointer hover:text-white">
                            <input type="checkbox" className="mr-2 rounded text-blue-500 focus:ring-blue-500 bg-white/10 border-gray-300/30" />
                            Remember me
                        </label>
                        <a href="#" className="text-blue-300 hover:text-white transition duration-200">Forgot Password?</a>
                    </div>

                    <Link
                        to="/"
                        className="block w-full text-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transform hover:-translate-y-0.5 transition duration-200"
                    >
                        Sign In
                    </Link>
                </form>

                <div className="mt-8 text-center text-gray-300">
                    <p>Don't have an account? <Link to="/signup" className="text-blue-300 hover:text-white font-medium ml-1 transition duration-200">Sign Up</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;