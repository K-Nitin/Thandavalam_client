import React, { useState } from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TrainIcon from '@mui/icons-material/Train';
import DirectionsIcon from '@mui/icons-material/Directions';
import GroupIcon from '@mui/icons-material/Group';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { trains } from '../data/trains';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');

    const stats = [
        { title: 'Total Trains', count: trains.length, icon: <TrainIcon fontSize="large" />, color: 'bg-blue-500' },
        { title: 'Active Routes', count: '12', icon: <DirectionsIcon fontSize="large" />, color: 'bg-green-500' },
        { title: 'Registered Users', count: '1,240', icon: <GroupIcon fontSize="large" />, color: 'bg-purple-500' },
        { title: 'Today Bookings', count: '345', icon: <DashboardIcon fontSize="large" />, color: 'bg-orange-500' },
    ];

    const handleLogout = () => {
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-100 flex font-sans">
            {/* Sidebar */}
            <div className="w-64 bg-gray-900 text-white h-screen sticky top-0 flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <h1 className="text-2xl font-bold tracking-wider">THANDAVALAM <span className="text-indigo-400 text-sm block">ADMIN</span></h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'overview' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <DashboardIcon /> Overview
                    </button>
                    <button onClick={() => setActiveTab('trains')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'trains' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <TrainIcon /> Manage Trains
                    </button>
                    <button onClick={() => setActiveTab('routes')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'routes' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <DirectionsIcon /> Manage Routes
                    </button>
                    <button onClick={() => setActiveTab('users')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'users' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <GroupIcon /> Users
                    </button>
                    <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'settings' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <SettingsIcon /> Settings
                    </button>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600/20 text-red-400 transition">
                        <LogoutIcon /> Logout
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-8 overflow-y-auto">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 capitalize">{activeTab.replace('-', ' ')}</h2>

                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
                                <div className={`p-4 rounded-lg text-white ${stat.color}`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">{stat.title}</p>
                                    <h3 className="text-2xl font-bold text-gray-800">{stat.count}</h3>
                                </div>
                            </div>
                        ))}
                        <div className="col-span-1 lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                                        <span className="text-gray-600">New Booking #PNR{Math.floor(Math.random() * 10000)}</span>
                                        <span className="text-gray-400">2 mins ago</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'trains' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="p-4 text-gray-600 font-semibold">Train No</th>
                                    <th className="p-4 text-gray-600 font-semibold">Name</th>
                                    <th className="p-4 text-gray-600 font-semibold">Source</th>
                                    <th className="p-4 text-gray-600 font-semibold">Destination</th>
                                    <th className="p-4 text-gray-600 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {trains.map((train) => (
                                    <tr key={train.id} className="hover:bg-gray-50">
                                        <td className="p-4 font-mono text-indigo-600">{train.number}</td>
                                        <td className="p-4 font-medium">{train.name}</td>
                                        <td className="p-4 text-gray-600">{train.from}</td>
                                        <td className="p-4 text-gray-600">{train.to}</td>
                                        <td className="p-4">
                                            <button className="text-indigo-600 hover:underline mr-3">Edit</button>
                                            <button className="text-red-500 hover:underline">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Placeholder for other tabs */}
                {(activeTab === 'routes' || activeTab === 'users' || activeTab === 'settings') && (
                    <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-200 text-center">
                        <p className="text-gray-500">Module under development.</p>
                    </div>
                )}

            </div>
        </div>
    )
}

export default AdminDashboard