import React, { useState } from 'react';
import './css/Home.css'
import { useNavigate } from 'react-router-dom'; // Changed from Link to useNavigate for form submission
import TrainIcon from '@mui/icons-material/Train';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import DirectionsIcon from '@mui/icons-material/Directions';
import { stations } from '../data/stations';

const Home = () => {
  const navigate = useNavigate();
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [date, setDate] = useState('');
  const [coachClass, setCoachClass] = useState('All');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/search-trains', { state: { from: fromStation, to: toStation, date, class: coachClass } });
  };

  const features = [
    { title: 'Book Ticket', icon: <ConfirmationNumberIcon fontSize="large" />, path: '/search-trains', desc: 'Book your train tickets instantly' },
    { title: 'PNR Status', icon: <TrainIcon fontSize="large" />, path: '/ps', desc: 'Check your PDF current status' },
    { title: 'Train Status', icon: <DirectionsIcon fontSize="large" />, path: '/ts', desc: 'Track your train in real-time' },
    { title: 'Food on Train', icon: <RestaurantIcon fontSize="large" />, path: '/ft', desc: 'Order fresh food for your journey' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      {/* Hero Section / Welcome */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-indigo-600 mb-4">
          Thandavalam
        </h1>
        <p className="text-xl text-gray-600 font-medium tracking-wide">
          Your Journey, Simplified.
        </p>
      </div>

      {/* Search Form Card */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 mb-16 border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <TrainIcon className="text-indigo-600" /> Search Trains
        </h2>
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600 uppercase tracking-wider">From</label>
            <input
              list="station-list"
              type="text"
              placeholder="Origin Station"
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              value={fromStation}
              onChange={(e) => setFromStation(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600 uppercase tracking-wider">To</label>
            <input
              list="station-list"
              type="text"
              placeholder="Destination"
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              value={toStation}
              onChange={(e) => setToStation(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Date</label>
            <input
              type="date"
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Class</label>
            <select
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition bg-white"
              value={coachClass}
              onChange={(e) => setCoachClass(e.target.value)}
            >
              <option value="All">All Classes</option>
              <option value="1A">AC First Class (1A)</option>
              <option value="2A">AC 2 Tier (2A)</option>
              <option value="3A">AC 3 Tier (3A)</option>
              <option value="SL">Sleeper (SL)</option>
              <option value="CC">Chair Car (CC)</option>
            </select>
          </div>

          <button
            type="submit"
            className="p-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold rounded-lg shadow-md hover:shadow-lga hover:scale-105 transition transform duration-200"
          >
            SEARCH
          </button>
        </form>

        {/* Datalist for Autocomplete */}
        <datalist id="station-list">
          {stations.map((station) => (
            <option key={station.code} value={station.name} />
          ))}
        </datalist>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {features.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group border border-gray-100 flex flex-col items-center text-center"
          >
            <div className="text-indigo-500 mb-4 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home