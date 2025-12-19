import React from 'react';
import { Link } from 'react-router-dom';
import bg from '../assets/bg.jpeg';

const Signup = () => {
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="absolute inset-0 bg-black opacity-40"></div>

            <div className="relative z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
                <h2 className="text-4xl font-bold text-center text-white mb-8">Sign Up</h2>

                <form className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-1">Full Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-white/10 border border-gray-300/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-1">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-white/10 border border-gray-300/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 bg-white/10 border border-gray-300/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            placeholder="Create a password"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-1">Confirm Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 bg-white/10 border border-gray-300/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            placeholder="Confirm your password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transform hover:-translate-y-0.5 transition duration-200"
                    >
                        Create Account
                    </button>
                </form>

                <div className="mt-8 text-center text-gray-300">
                    <p>Already have an account? <Link to="/login" className="text-blue-300 hover:text-white font-medium ml-1 transition duration-200">Log In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Signup;