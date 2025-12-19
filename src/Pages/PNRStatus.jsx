import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

const PNRStatus = () => {
  const [pnr, setPnr] = useState('');
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    if (pnr.length !== 10) {
      alert("Please enter a valid 10-digit PNR number");
      return;
    }

    // Mock Result
    setResult({
      pnr: pnr,
      train: { name: 'Tejas Express', number: '22671' },
      doj: '19-12-2025',
      from: 'Chennai Egmore',
      to: 'Madurai Jn',
      passengers: [
        { name: 'Passenger 1', currStatus: 'CNF / D4 / 45' },
        { name: 'Passenger 2', currStatus: 'CNF / D4 / 46' }
      ],
      chartPrepared: true
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <ConfirmationNumberIcon fontSize="large" className="text-indigo-600" /> Check PNR Status
      </h1>

      <form onSubmit={handleCheck} className="flex gap-4 w-full max-w-xl bg-white p-6 rounded-xl shadow-md mb-10">
        <input
          type="text"
          maxLength="10"
          placeholder="Enter 10-digit PNR Number"
          className="flex-1 p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-lg"
          value={pnr}
          onChange={(e) => setPnr(e.target.value)}
        />
        <button type="submit" className="bg-indigo-600 text-white px-6 rounded-lg font-bold hover:bg-indigo-700 transition">
          CHECK
        </button>
      </form>

      {result && (
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden animate-fade-in-up">
          <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
            <span className="font-mono tracking-wider">PNR: {result.pnr}</span>
            <span className="bg-green-500 text-xs px-2 py-1 rounded font-bold">CHART PREPARED</span>
          </div>

          <div className="p-6">
            <div className="flex justify-between mb-6 border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{result.train.name}</h3>
                <span className="text-sm text-gray-500">#{result.train.number}</span>
              </div>
              <div className="text-right">
                <h3 className="text-xl font-bold text-gray-800">{result.doj}</h3>
                <span className="text-sm text-gray-500">Date of Journey</span>
              </div>
            </div>

            <div className="flex justify-between mb-6 text-sm">
              <div>
                <span className="block text-gray-400 uppercase text-xs">From</span>
                <span className="font-semibold">{result.from}</span>
              </div>
              <div>
                <span className="block text-gray-400 uppercase text-xs text-right">To</span>
                <span className="font-semibold">{result.to}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex justify-between p-3 border-b border-gray-200 bg-gray-100 font-semibold text-gray-600 text-sm">
                <span>Passenger</span>
                <span>Current Status</span>
              </div>
              {result.passengers.map((p, idx) => (
                <div key={idx} className="flex justify-between p-3 border-b border-gray-100 last:border-0">
                  <span className="font-medium text-gray-800">{p.name}</span>
                  <span className="font-bold text-green-600">{p.currStatus}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PNRStatus