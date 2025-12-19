import React, { useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DirectionsTransitIcon from '@mui/icons-material/DirectionsTransit';
import { stations } from '../data/stations';

const ArrivalDeparture = () => {
  const [station, setStation] = useState('');
  const [schedule, setSchedule] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
    // Mock schedule data generation
    const mockSchedule = [
      { no: '12607', name: 'Lalbagh Exp', type: 'Arrival', time: '10:30', srcDest: 'KSR Bengaluru', status: 'On Time' },
      { no: '12675', name: 'Kovai Exp', type: 'Departure', time: '11:00', srcDest: 'Coimbatore Jn', status: 'Delayed 10m' },
      { no: '22671', name: 'Tejas Exp', type: 'Departure', time: '11:15', srcDest: 'Madurai Jn', status: 'On Time' },
      { no: '12637', name: 'Pandian Exp', type: 'Arrival', time: '11:45', srcDest: 'Chennai Egmore', status: 'On Time' },
      { no: '16101', name: 'Boat Mail', type: 'Departure', time: '12:10', srcDest: 'Rameswaram', status: 'Rescheduled' },
    ];
    setSchedule(mockSchedule);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <AccessTimeIcon fontSize="large" className="text-indigo-600" /> Arrival & Departure
      </h1>

      <div className="w-full max-w-4xl bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        {/* Search Header */}
        <div className="bg-indigo-50 p-6 border-b border-indigo-100">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Station</label>
              <input
                list="stations-list"
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Enter Station Code or Name"
                value={station}
                onChange={(e) => setStation(e.target.value)}
                required
              />
              <datalist id="stations-list">
                {stations.map(s => <option key={s.code} value={s.name} />)}
              </datalist>
            </div>
            <button
              type="submit"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition w-full md:w-auto"
            >
              GET SCHEDULE
            </button>
          </form>
        </div>

        {/* Schedule Table */}
        {searched && (
          <div className="p-6 overflow-x-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Live Station Board: <span className="text-indigo-600">{station || 'Chennai Central (MAS)'}</span>
              </h2>
              <span className="text-sm text-gray-500">Last Updated: Just now</span>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wider">
                  <th className="p-4 rounded-tl-lg">Train No</th>
                  <th className="p-4">Train Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Time</th>
                  <th className="p-4">Source / Destination</th>
                  <th className="p-4 rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {schedule.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-mono font-bold text-indigo-700">{row.no}</td>
                    <td className="p-4 font-medium text-gray-800 flex items-center gap-2">
                      <DirectionsTransitIcon fontSize="small" className="text-gray-400" />
                      {row.name}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${row.type === 'Arrival' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {row.type}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-gray-700">{row.time}</td>
                    <td className="p-4 text-gray-600">{row.srcDest}</td>
                    <td className={`p-4 font-semibold ${row.status === 'On Time' ? 'text-green-600' : 'text-red-500'}`}>
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ArrivalDeparture