import React, { useState } from 'react';
import TrainIcon from '@mui/icons-material/Train';
import SearchIcon from '@mui/icons-material/Search';
import { trains } from '../data/trains';

const Status = () => {
  const [trainNum, setTrainNum] = useState('');
  const [statusData, setStatusData] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Allow any 5 digit number, mock result
    if (trainNum.length < 5) {
      setError('Please enter a valid 5 digit train number');
      setStatusData(null);
      return;
    }

    const foundTrain = trains.find(t => t.number === trainNum) || {
      name: 'Express Special',
      number: trainNum,
      from: 'Origin',
      to: 'Destination'
    };

    const mockStatus = {
      ...foundTrain,
      currentStation: 'Katpadi Jn',
      delay: 'On Time',
      lastUpdated: 'Just now',
      stations: [
        { name: foundTrain.from, time: '10:00', status: 'Departed', passed: true },
        { name: 'Arakkonam Jn', time: '11:30', status: 'Departed', passed: true },
        { name: 'Katpadi Jn', time: '12:45', status: 'Arrived', passed: true, current: true },
        { name: 'Jolarpettai', time: '14:20', status: 'Expected', passed: false },
        { name: foundTrain.to, time: '18:00', status: 'Scheduled', passed: false },
      ]
    };

    setStatusData(mockStatus);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <TrainIcon fontSize="large" className="text-indigo-600" /> Live Train Status
      </h1>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl flex gap-4 mb-10 border border-gray-200">
        <input
          type="text"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-lg"
          placeholder="Enter Train Number (e.g. 12607)"
          value={trainNum}
          onChange={(e) => setTrainNum(e.target.value)}
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 flex items-center gap-2"
        >
          <SearchIcon /> Check Status
        </button>
      </form>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Status Result */}
      {statusData && (
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-indigo-600 p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">{statusData.name} ({statusData.number})</h2>
                <p className="opacity-90">{statusData.from} ➝ {statusData.to}</p>
              </div>
              <div className="text-right bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                <span className="block text-xs uppercase tracking-wider">Delay Details</span>
                <span className="font-bold text-xl">{statusData.delay}</span>
              </div>
            </div>
            <div className="mt-4 text-sm opacity-75 flex gap-4">
              <span>Last Updated: {statusData.lastUpdated}</span>
              <span> | </span>
              <span>Run Day: Daily</span>
            </div>
          </div>

          <div className="p-8">
            <div className="relative border-l-2 border-indigo-200 ml-4 space-y-8">
              {statusData.stations.map((stop, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 ${stop.passed ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300'} ${stop.current ? 'ring-4 ring-indigo-200' : ''}`}></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className={`text-lg font-bold ${stop.current ? 'text-indigo-600' : 'text-gray-700'}`}>{stop.name}</h4>
                      <span className={`text-sm ${stop.current ? 'text-indigo-500 font-medium' : 'text-gray-500'}`}>{stop.status}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-semibold text-gray-800">{stop.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export default Status