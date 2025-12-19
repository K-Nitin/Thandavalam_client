import React, { useRef, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PrintIcon from '@mui/icons-material/Print';
import DownloadIcon from '@mui/icons-material/Download';
import HomeIcon from '@mui/icons-material/Home';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ETicket = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { booking } = location.state || {};
    const ticketRef = useRef();

    if (!booking) {
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-4">
                <p className="text-xl text-gray-600">No booking details found.</p>
                <button
                    onClick={() => navigate('/home')}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                >
                    Go Home
                </button>
            </div>
        );
    }

    const { pnr, train, passenger, travelClass, date, bookingDate } = booking;

    const seatNumber = useMemo(() => {
        // Generate consistent seat number based on PNR
        const pnrNum = parseInt(pnr?.replace(/\D/g, '') || '1234');
        return (pnrNum % 72) + 1;
    }, [pnr]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 flex flex-col items-center">

            {/* Success Message (Screen Only) */}
            <div className="text-center mb-8 print:hidden">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <CheckCircleIcon className="text-green-600 text-4xl" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800">Booking Confirmed!</h1>
                <p className="text-gray-500 mt-2">Your ticket has been booked successfully.</p>
            </div>

            {/* Ticket Card */}
            <div ref={ticketRef} className="bg-white w-full max-w-3xl rounded-xl shadow-xl overflow-hidden print:shadow-none print:border print:border-gray-300">
                {/* Header */}
                <div className="bg-gradient-to-r from-sky-600 to-indigo-600 p-6 text-white flex justify-between items-center print:bg-gray-800 print:text-black">
                    <div>
                        <h2 className="text-2xl font-bold font-mono tracking-widest">THANDAVALAM</h2>
                        <span className="text-sm opacity-80">E-TICKET / BOARDING PASS</span>
                    </div>
                    <div className="text-right">
                        <span className="block text-xs opacity-75">PNR NUMBER</span>
                        <span className="text-2xl font-bold font-mono tracking-wider">{pnr}</span>
                    </div>
                </div>

                <div className="p-8">
                    {/* Train Info */}
                    <div className="flex justify-between items-center pb-6 border-b border-gray-200 mb-6">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{train.name}</h3>
                            <span className="text-gray-500 font-mono text-sm">#{train.number}</span>
                        </div>
                        <div className="text-right">
                            <span className="block text-sm text-gray-500">Booking Date</span>
                            <span className="font-semibold text-gray-800">{bookingDate}</span>
                        </div>
                    </div>

                    {/* Journey Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                        <div>
                            <span className="block text-xs text-gray-400 uppercase">From</span>
                            <span className="text-lg font-bold text-gray-800">{train.from}</span>
                            <span className="block text-sm text-gray-600">{train.departure}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400 uppercase">To</span>
                            <span className="text-lg font-bold text-gray-800">{train.to}</span>
                            <span className="block text-sm text-gray-600">{train.arrival}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400 uppercase">Date</span>
                            <span className="text-lg font-bold text-gray-800">{date}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-gray-400 uppercase">Class</span>
                            <span className="text-lg font-bold text-gray-800">{travelClass.type}</span>
                        </div>
                    </div>

                    {/* Passenger Info */}
                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Passenger Details</h4>
                        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-200 pb-2 mb-2 last:border-0 last:mb-0 last:pb-0">
                            <div className="font-semibold text-gray-800 w-full md:w-1/3">{passenger.name}</div>
                            <div className="text-gray-600 w-full md:w-1/3 text-center">{passenger.age} Yrs | {passenger.gender}</div>
                            <div className="text-green-600 font-bold w-full md:w-1/3 text-right">CNF / S5 / {seatNumber}</div>
                        </div>
                    </div>

                    {/* Footer Infos */}
                    <div className="mt-8 pt-4 border-t border-gray-200 flex justify-between text-xs text-gray-400">
                        <span>* This is a computer generated ticket.</span>
                        <span>IRCTC / Thandavalam</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-8 print:hidden">
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
                >
                    <PrintIcon /> Print Ticket
                </button>
                <button
                    className="flex items-center gap-2 bg-indigo-50 text-indigo-700 border border-indigo-200 px-6 py-3 rounded-lg hover:bg-indigo-100 transition"
                >
                    <DownloadIcon /> Download
                </button>
                <button
                    onClick={() => navigate('/home')}
                    className="flex items-center gap-2 bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition"
                >
                    <HomeIcon /> Home
                </button>
            </div>
        </div>
    );
};

export default ETicket;
