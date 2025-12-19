import React, { useState } from 'react';
import MapIcon from '@mui/icons-material/Map';
import SearchIcon from '@mui/icons-material/Search';

const Route = () => {
  const [trainNum, setTrainNum] = useState('');
  const [routeData, setRouteData] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    // Mock data
    const mockRoute = {
      trainName: 'Lalbagh SF Express',
      number: trainNum || '12607',
      days: 'Daily',
      stations: [
        { name: 'Chennai Central', code: 'MAS', arr: '---', dep: '15:30', dist: '0 km', day: 1 },
        { name: 'Arakkonam Jn', code: 'AJJ', arr: '16:35', dep: '16:40', dist: '69 km', day: 1 },
        { name: 'Sholinghur', code: 'SHU', arr: '16:58', dep: '17:00', dist: '90 km', day: 1 },
        { name: 'Walajah Road Jn', code: 'WJR', arr: '17:13', dep: '17:15', dist: '105 km', day: 1 },
        { name: 'Katpadi Jn', code: 'KPD', arr: '17:38', dep: '17:40', dist: '130 km', day: 1 },
        { name: 'Ambur', code: 'AB', arr: '18:18', dep: '18:20', dist: '182 km', day: 1 },
        { name: 'Jolarpettai', code: 'JTJ', arr: '18:53', dep: '18:55', dist: '214 km', day: 1 },
        { name: 'Bangarapet', code: 'BWT', arr: '20:04', dep: '20:05', dist: '289 km', day: 1 },
        { name: 'Krishnarajapuram', code: 'KJM', arr: '20:58', dep: '21:00', dist: '346 km', day: 1 },
        { name: 'Bengaluru Cant', code: 'BNC', arr: '21:10', dep: '21:12', dist: '355 km', day: 1 },
        { name: 'KSR Bengaluru', code: 'SBC', arr: '21:35', dep: '---', dist: '359 km', day: 1 },
      ]
    };
    setRouteData(mockRoute);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <MapIcon fontSize="large" className="text-indigo-600" /> Train Route
      </h1>

      <form onSubmit={handleSearch} className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl flex gap-4 mb-10 border border-gray-200">
        <input
          type="text"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-lg"
          placeholder="Enter Train Number (e.g. 12607)"
          value={trainNum}
          onChange={(e) => setTrainNum(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 flex items-center gap-2"
        >
          <SearchIcon /> GET ROUTE
        </button>
      </form>

      {routeData && (
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gray-800 text-white p-6 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">{routeData.trainName} ({routeData.number})</h2>
              <p className="opacity-75 text-sm">Runs: {routeData.days}</p>
            </div>
          </div>

          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold border-b border-gray-200">
                <tr>
                  <th className="p-4">Station Name</th>
                  <th className="p-4">Code</th>
                  <th className="p-4">Arrives</th>
                  <th className="p-4">Departs</th>
                  <th className="p-4">Distance</th>
                  <th className="p-4">Day</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {routeData.stations.map((stop, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition text-gray-700">
                    <td className="p-4 font-bold text-gray-800 border-l-4 border-transparent hover:border-indigo-500">{stop.name}</td>
                    <td className="p-4 font-mono text-indigo-600">{stop.code}</td>
                    <td className="p-4">{stop.arr}</td>
                    <td className="p-4">{stop.dep}</td>
                    <td className="p-4">{stop.dist}</td>
                    <td className="p-4">{stop.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Route