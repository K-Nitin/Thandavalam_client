import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import { useNavigate, Link } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import HistoryIcon from '@mui/icons-material/History';
import LogoutIcon from '@mui/icons-material/Logout';
import TrainIcon from '@mui/icons-material/Train';
import HomeIcon from '@mui/icons-material/Home';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import { useBooking } from '../Context/BookingContext';

const UserDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('upcoming');
    const [bookings, setBookings] = useState([]);

    const mockUser = {
        name: 'Nitin K',
        email: 'tin@gmail.com',
        mobile: '+91 9876543210',
        address: 'Coimbatore, Tamil Nadu'
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ticketsRes, foodRes] = await Promise.all([
                    axios.get(`${API_URL}/api/tickets`),
                    axios.get(`${API_URL}/api/food`)
                ]);

                const tickets = ticketsRes.data;
                const foodOrders = foodRes.data;

                // Merge food orders into tickets based on PNR
                const mergedBookings = tickets.map(ticket => {
                    const ticketFood = foodOrders.filter(order => order.pnr === ticket.pnr).map(f => ({
                        name: f.itemName,
                        quantity: f.quantity,
                        price: f.price
                    }));

                    return {
                        ...ticket,
                        date: ticket.journeyDate, // Map backend fields to UI fields if needed
                        status: ticket.bookingStatus,
                        ticketPrice: 500, // Mock price if not in DB, or assume standard. DB has price? Ticket model has no price field. I'll mock it or derive it.
                        // Wait, UserDashboard expects `ticket.train` object with name, number?
                        // Backend Ticket has: pnr, trainName, trainNumber, from, to, journeyDate, passengerName, seatNumber, bookingStatus
                        // UI Expects: booking.train.name, booking.train.number
                        train: {
                            name: ticket.trainName,
                            number: ticket.trainNumber
                        },
                        passengers: [{
                            name: ticket.passengerName,
                            seat: ticket.seatNumber,
                            gender: 'N/A', // Not in DB
                            age: 'N/A' // Not in DB
                        }],
                        food: ticketFood
                    };
                });

                setBookings(mergedBookings);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            }
        };

        fetchData();
    }, []);

    const upcomingBookings = bookings; // Show all for now
    const pastBookings = [];

    const handleLogout = () => {
        // Clear auth if any
        navigate('/');
    };

    const BookingCard = ({ booking }) => {
        const foodTotal = booking.food ? booking.food.reduce((acc, item) => acc + (item.price * item.quantity), 0) : 0;
        const grandTotal = booking.ticketPrice + foodTotal;

        return (
            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500 mb-6">
                <div className="flex justify-between items-start border-b pb-4 mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <TrainIcon className="text-indigo-500" />
                            <h3 className="font-bold text-xl text-gray-800">{booking.train.name}</h3>
                        </div>
                        <p className="text-gray-600 font-medium">{booking.from} <span className="text-xl mx-1">➝</span> {booking.to}</p>
                        <p className="text-sm text-gray-500 mt-1">Date: {booking.date} | PNR: <span className="font-mono text-black font-bold">{booking.pnr}</span></p>
                    </div>
                    <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${booking.status === 'CNF' || booking.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {booking.status}
                        </span>
                        <p className="mt-2 text-2xl font-bold text-indigo-600">₹{grandTotal}</p>
                        <p className="text-xs text-gray-400">Total Including Food</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <AccountCircleIcon fontSize="small" /> Passenger Details
                        </h4>
                        <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                            {booking.passengers.map((p, i) => (
                                <div key={i} className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-800">{p.name} ({p.gender}, {p.age})</span>
                                    <span className="font-mono text-indigo-600">{p.seat}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <FastfoodIcon fontSize="small" /> Food Orders
                        </h4>
                        <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                            {booking.food && booking.food.length > 0 ? (
                                <>
                                    {booking.food.map((f, i) => (
                                        <div key={i} className="flex justify-between text-sm">
                                            <span className="text-gray-600">{f.name} x {f.quantity}</span>
                                            <span className="font-medium text-gray-800">₹{f.price * f.quantity}</span>
                                        </div>
                                    ))}
                                    <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between text-sm font-bold">
                                        <span>Food Total</span>
                                        <span>₹{foodTotal}</span>
                                    </div>
                                </>
                            ) : (
                                <p className="text-sm text-gray-400 italic">No food ordered.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-lg h-screen sticky top-0 py-8 px-4 flex flex-col">
                <div className="flex flex-col items-center mb-10">
                    <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-4">
                        <AccountCircleIcon style={{ fontSize: 60 }} />
                    </div>
                    <h2 className="font-bold text-gray-800 text-lg">{mockUser.name}</h2>
                    <p className="text-gray-500 text-sm">{mockUser.email}</p>
                </div>

                <nav className="flex-1 space-y-2">
                    <button
                        onClick={() => setActiveTab('upcoming')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'upcoming' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <ConfirmationNumberIcon /> Upcoming Journeys
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'history' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <HistoryIcon /> Booking History
                    </button>
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${activeTab === 'profile' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        <AccountCircleIcon /> My Profile
                    </button>
                    <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition">
                        <HomeIcon /> Back to Home
                    </Link>
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-auto w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-500 hover:bg-red-50 transition"
                >
                    <LogoutIcon /> Logout
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-10 overflow-y-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 capitalize">{activeTab.replace('-', ' ')}</h1>

                {activeTab === 'upcoming' && (
                    <div className="space-y-6">
                        {upcomingBookings.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 bg-white rounded-xl shadow-sm">
                                <p className="text-xl mb-4">No upcoming journeys found.</p>
                                <Link to="/" className="text-indigo-600 font-bold hover:underline">Book a Ticket Now</Link>
                            </div>
                        ) : (
                            upcomingBookings.map((booking, idx) => (
                                <BookingCard key={idx} booking={booking} />
                            ))
                        )}
                    </div>
                )}

                {activeTab === 'history' && (
                    <div className="space-y-6">
                        {pastBookings.map((booking, idx) => (
                            <BookingCard key={idx} booking={booking} />
                        ))}
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-500 text-sm mb-1">Full Name</label>
                                <p className="font-semibold text-gray-800 text-lg">{mockUser.name}</p>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-sm mb-1">Email</label>
                                <p className="font-semibold text-gray-800 text-lg">{mockUser.email}</p>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-sm mb-1">Mobile</label>
                                <p className="font-semibold text-gray-800 text-lg">{mockUser.mobile}</p>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-sm mb-1">Address</label>
                                <p className="font-semibold text-gray-800 text-lg">{mockUser.address}</p>
                            </div>
                        </div>
                        <button className="mt-8 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">Edit Profile</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default UserDashboard
