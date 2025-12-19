import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [tickets, setTickets] = useState([]);
    const [foodOrders, setFoodOrders] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [ticketsRes, foodRes] = await Promise.all([
                axios.get(`${API_URL}/api/tickets`),
                axios.get(`${API_URL}/api/food`)
            ]);
            setTickets(ticketsRes.data);
            setFoodOrders(foodRes.data);
        } catch (error) {
            console.error("Error fetching admin data:", error);
        }
    };

    const handleDeleteTicket = async (id) => {
        if (window.confirm("Delete this ticket?")) {
            try {
                await axios.delete(`${API_URL}/api/tickets/${id}`);
                setTickets(tickets.filter(t => t._id !== id));
            } catch (error) {
                console.error("Delete error:", error);
                alert("Failed to delete ticket");
            }
        }
    };

    const handleDeleteFood = async (id) => {
        if (window.confirm("Delete this order?")) {
            try {
                await axios.delete(`${API_URL}/api/food/${id}`);
                setFoodOrders(foodOrders.filter(f => f._id !== id));
            } catch (error) {
                console.error("Delete error:", error);
                alert("Failed to delete order");
            }
        }
    };

    const stats = [
        { title: 'Total Tickets', count: tickets.length, icon: <ConfirmationNumberIcon fontSize="large" />, color: 'bg-blue-500' },
        { title: 'Food Orders', count: foodOrders.length, icon: <FastfoodIcon fontSize="large" />, color: 'bg-green-500' },
        { title: 'Registered Users', count: '1,240', icon: <GroupIcon fontSize="large" />, color: 'bg-purple-500' },
        { title: 'Revenue', count: '₹' + (tickets.length * 500 + foodOrders.reduce((a, b) => a + (b.price * b.quantity), 0)), icon: <DashboardIcon fontSize="large" />, color: 'bg-orange-500' },
    ];

    const recentActivity = useMemo(() => [
        { message: `New Booking #PNR${1000 + tickets.length}`, time: '2 mins ago' },
        { message: `Food Order #${2000 + foodOrders.length}`, time: '5 mins ago' },
        { message: 'User Registration', time: '10 mins ago' }
    ], [tickets.length, foodOrders.length]);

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
                    <button onClick={() => setActiveTab('tickets')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'tickets' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <ConfirmationNumberIcon /> Manage Tickets
                    </button>
                    <button onClick={() => setActiveTab('food')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === 'food' ? 'bg-indigo-600' : 'hover:bg-gray-800'}`}>
                        <FastfoodIcon /> Food Orders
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
                                {recentActivity.map((activity, i) => (
                                    <div key={i} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                                        <span className="text-gray-600">{activity.message}</span>
                                        <span className="text-gray-400">{activity.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'tickets' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="p-4 text-gray-600 font-semibold">PNR</th>
                                    <th className="p-4 text-gray-600 font-semibold">Train</th>
                                    <th className="p-4 text-gray-600 font-semibold">Passenger</th>
                                    <th className="p-4 text-gray-600 font-semibold">Journey</th>
                                    <th className="p-4 text-gray-600 font-semibold">Status</th>
                                    <th className="p-4 text-gray-600 font-semibold">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {tickets.map((t) => (
                                    <tr key={t._id} className="hover:bg-gray-50">
                                        <td className="p-4 font-mono text-indigo-600">{t.pnr}</td>
                                        <td className="p-4 text-sm">
                                            <div className="font-bold">{t.trainName}</div>
                                            <div className="text-gray-500">{t.trainNumber}</div>
                                        </td>
                                        <td className="p-4 text-sm">
                                            <div className="font-bold">{t.passengerName}</div>
                                            <div className="text-gray-500">{t.seatNumber}</div>
                                        </td>
                                        <td className="p-4 text-sm">
                                            {t.from} ➝ {t.to}
                                            <div className="text-xs text-gray-400">{t.journeyDate}</div>
                                        </td>
                                        <td className="p-4 text-sm">
                                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">{t.bookingStatus}</span>
                                        </td>
                                        <td className="p-4">
                                            <button onClick={() => handleDeleteTicket(t._id)} className="text-red-500 hover:text-red-700 font-bold text-sm">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                                {tickets.length === 0 && (
                                    <tr><td colSpan="6" className="p-6 text-center text-gray-500">No tickets found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'food' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="p-4 text-gray-600 font-semibold">PNR</th>
                                    <th className="p-4 text-gray-600 font-semibold">Item</th>
                                    <th className="p-4 text-gray-600 font-semibold">Qty</th>
                                    <th className="p-4 text-gray-600 font-semibold">Price</th>
                                    <th className="p-4 text-gray-600 font-semibold">Station</th>
                                    <th className="p-4 text-gray-600 font-semibold">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {foodOrders.map((f) => (
                                    <tr key={f._id} className="hover:bg-gray-50">
                                        <td className="p-4 font-mono text-indigo-600">{f.pnr}</td>
                                        <td className="p-4 font-medium">{f.itemName}</td>
                                        <td className="p-4">{f.quantity}</td>
                                        <td className="p-4 font-bold text-gray-800">₹{f.price}</td>
                                        <td className="p-4 text-gray-500">{f.station}</td>
                                        <td className="p-4">
                                            <button onClick={() => handleDeleteFood(f._id)} className="text-red-500 hover:text-red-700 font-bold text-sm">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                                {foodOrders.length === 0 && (
                                    <tr><td colSpan="6" className="p-6 text-center text-gray-500">No orders found.</td></tr>
                                )}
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