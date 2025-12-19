import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from '../Context/BookingContext';
import PersonIcon from '@mui/icons-material/Person';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';

const PassengerDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { train, travelClass, date } = location.state || {};

    const [passengerName, setPassengerName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('Male');
    const [berthPreference, setBerthPreference] = useState('No Preference');

    if (!train) {
        return <div className="p-10 text-center">No train selected. Please search again.</div>;
    }

    const { addBooking } = useBooking();

    const handleBooking = async (e) => {
        e.preventDefault();

        // Generate a random PNR
        const pnr = Math.floor(1000000000 + Math.random() * 9000000000).toString();

        const ticketData = {
            pnr,
            trainName: train.name,
            trainNumber: train.number,
            from: train.from,
            to: train.to,
            journeyDate: date,
            passengerName: passengerName,
            seatNumber: `S5-${Math.floor(Math.random() * 72) + 1}`,
            bookingStatus: "Confirmed"
        };

        try {
            await axios.post(`${API_URL}/api/tickets/add`, ticketData);
            alert('Ticket Booked Successfully!');
            // Navigate to E-Ticket with details (passing state for immediate view if needed, though dashboard will fetch it)
            navigate('/dashboard');
        } catch (error) {
            console.error("Booking Error:", error);
            alert("Failed to book ticket. check console.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Passenger Form */}
                <div className="md:col-span-2 bg-white rounded-xl shadow-lg p-8 border border-gray-100 h-fit">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <PersonIcon className="text-indigo-600" /> Passenger Details
                    </h2>

                    <form onSubmit={handleBooking} className="flex flex-col gap-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                            <input
                                type="text"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="Enter passenger name"
                                value={passengerName}
                                onChange={(e) => setPassengerName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Age</label>
                                <input
                                    type="number"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="Age"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    required
                                    min="1"
                                    max="120"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Gender</label>
                                <select
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                >
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Transgender</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Berth Preference</label>
                            <select
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                                value={berthPreference}
                                onChange={(e) => setBerthPreference(e.target.value)}
                            >
                                <option>No Preference</option>
                                <option>Lower</option>
                                <option>Middle</option>
                                <option>Upper</option>
                                <option>Side Lower</option>
                                <option>Side Upper</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="mt-4 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold py-4 rounded-lg shadow-md hover:shadow-lg transition-transform hover:-translate-y-1"
                        >
                            PROCEED TO BOOK
                        </button>
                    </form>
                </div>

                {/* Journey Summary */}
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 h-fit sticky top-10">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Journey Summary</h3>

                    <div className="mb-4">
                        <h4 className="font-bold text-lg text-indigo-700">{train.name}</h4>
                        <p className="text-gray-500 text-sm">#{train.number}</p>
                    </div>

                    <div className="flex justify-between items-center mb-4 text-sm">
                        <div className="text-center">
                            <span className="font-bold block text-gray-800">{train.departure}</span>
                            <span className="text-gray-500">{train.from}</span>
                        </div>
                        <div className="text-gray-400">--- {train.duration} ---</div>
                        <div className="text-center">
                            <span className="font-bold block text-gray-800">{train.arrival}</span>
                            <span className="text-gray-500">{train.to}</span>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4 mb-4">
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Date</span>
                            <span className="font-semibold">{date}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Class</span>
                            <span className="font-semibold">{travelClass.type}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Passengers</span>
                            <span className="font-semibold">1</span>
                        </div>
                    </div>

                    <div className="bg-indigo-50 p-4 rounded-lg flex justify-between items-center">
                        <span className="font-bold text-indigo-900">Total Fare</span>
                        <span className="font-bold text-2xl text-indigo-700">₹{travelClass.price}</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PassengerDetails;
