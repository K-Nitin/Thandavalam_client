import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { trains } from '../data/trains';
import TrainIcon from '@mui/icons-material/Train';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Ticket = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = location.state || {}; // { from, to, date, class }

  // In a real app, filter trains based on searchParams here. 
  // For now, we show all trains or filter by simple logic if matching data exists.
  const filteredTrains = trains;

  const handleBook = (train, travelClass) => {
    navigate('/passenger-details', {
      state: {
        train,
        travelClass,
        date: searchParams.date || new Date().toISOString().split('T')[0]
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-20">
      {/* Header / Search Summary */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Select Your Train</h1>
        <div className="flex flex-wrap gap-4 text-gray-600 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <span className="font-semibold text-indigo-600">{searchParams.from || 'Origin'}</span>
          <ArrowForwardIcon fontSize="small" className="mt-1" />
          <span className="font-semibold text-indigo-600">{searchParams.to || 'Destination'}</span>
          <span className="border-l pl-4 border-gray-300">{searchParams.date || 'Today'}</span>
          <span className="border-l pl-4 border-gray-300">{searchParams.class || 'All Classes'}</span>
        </div>
      </div>

      {/* Train List */}
      <div className="flex flex-col gap-6">
        {filteredTrains.map((train) => (
          <div key={train.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
            {/* Train Header */}
            <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-2 rounded-full text-indigo-600">
                  <TrainIcon />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{train.name}</h3>
                  <span className="text-sm text-gray-500 font-mono">#{train.number}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-sm text-gray-500">Duration</span>
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  <AccessTimeIcon fontSize="small" className="text-gray-400" /> {train.duration}
                </span>
              </div>
            </div>

            {/* Train Schedule */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="text-center md:text-left">
                <span className="text-2xl font-bold text-gray-800">{train.departure}</span>
                <p className="text-gray-500 text-sm">{train.from}</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="w-full h-1 bg-gray-200 relative mb-1">
                  <div className="absolute top-1/2 left-0 w-2 h-2 bg-gray-400 rounded-full transform -translate-y-1/2"></div>
                  <div className="absolute top-1/2 right-0 w-2 h-2 bg-gray-400 rounded-full transform -translate-y-1/2"></div>
                </div>
                <span className="text-xs text-gray-400">runs daily</span>
              </div>

              <div className="text-center md:text-right">
                <span className="text-2xl font-bold text-gray-800">{train.arrival}</span>
                <p className="text-gray-500 text-sm">{train.to}</p>
              </div>
            </div>

            {/* Classes / Availability */}
            <div className="p-6 pt-0 bg-white">
              <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Available Classes</h4>
              <div className="flex flex-wrap gap-4">
                {train.classes.map((cls, idx) => (
                  <div
                    key={idx}
                    className="flex-1 min-w-[140px] bg-white border border-gray-200 rounded-lg p-3 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-all group"
                    onClick={() => handleBook(train, cls)}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-gray-700 group-hover:text-indigo-700">{cls.type}</span>
                      <span className="text-lg font-bold text-gray-800">₹{cls.price}</span>
                    </div>
                    <div className={`text-sm ${cls.available > 0 ? 'text-green-600' : 'text-red-500'} font-medium`}>
                      {cls.available > 0 ? `BERTHS ${cls.available}` : 'WL 12'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTrains.length === 0 && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-gray-400">No trains found</h2>
          <p className="text-gray-500">Try changing your search parameters.</p>
        </div>
      )}
    </div>
  )
}

export default Ticket