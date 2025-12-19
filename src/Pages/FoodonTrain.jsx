import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import { useNavigate } from 'react-router-dom';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import { foodMenu } from '../data/food';
import { useBooking } from '../Context/BookingContext';

const FoodonTrain = () => {
  const [pnr, setPnr] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState({});
  const { getBooking, updateBookingFood } = useBooking();
  const navigate = useNavigate();

  // State to store valid booking details
  const [booking, setBooking] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (pnr.length === 10) {
      try {
        const response = await axios.get(`${API_URL}/api/tickets`);
        const tickets = response.data;
        const foundTicket = tickets.find(t => t.pnr === pnr);

        if (foundTicket) {
          setBooking(foundTicket);
          setMenuOpen(true);
        } else {
          alert('PNR not found. Please book a ticket first.');
        }
      } catch (error) {
        console.error("Error fetching tickets:", error);
        alert("Error validating PNR.");
      }
    } else {
      alert('Please enter a valid 10-digit PNR');
    }
  };

  const updateCart = (item, delta) => {
    const currentQty = cart[item.id]?.qty || 0;
    const newQty = currentQty + delta;

    if (newQty <= 0) {
      const newCart = { ...cart };
      delete newCart[item.id];
      setCart(newCart);
    } else {
      setCart({
        ...cart,
        [item.id]: { ...item, qty: newQty }
      });
    }
  };

  const cleanPrice = (priceStr) => {
    // Handle string prices like "$10" or "10"
    return Number(priceStr.toString().replace(/[^0-9.]/g, ''));
  };

  const handlePlaceOrder = async () => {
    const orderPromises = Object.values(cart).map(item => {
      const orderData = {
        pnr: booking.pnr,
        trainNumber: booking.trainNumber, // Uses data from fetched ticket
        itemName: item.name,
        quantity: item.qty,
        price: cleanPrice(item.price), // Ensure number
        station: "Salem" // Hardcoded as per sample request or logic? Sample had Salem. I'll use Salem for now as station selection isn't in UI.
      };
      return axios.post(`${API_URL}/api/food/add`, orderData);
    });

    try {
      await Promise.all(orderPromises);
      alert('Order Placed Successfully! View in Dashboard.');
      navigate('/dashboard');
    } catch (error) {
      console.error("Order Error:", error);
      alert('Failed to place some orders.');
    }
  };

  const cartTotal = Object.values(cart).reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartCount = Object.values(cart).reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <RestaurantIcon fontSize="large" className="text-indigo-600" /> Food on Train
      </h1>

      {/* PNR Check */}
      {!menuOpen && (
        <div className="w-full max-w-xl bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center">
          <h2 className="text-xl font-semibold mb-6">Enter PNR to View Menu</h2>
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Enter 10-digit PNR"
              maxLength="10"
              value={pnr}
              onChange={(e) => setPnr(e.target.value)}
            />
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700">
              VIEW MENU
            </button>
          </form>
        </div>
      )}

      {/* Menu */}
      {menuOpen && (
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {foodMenu.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
                <div className="h-40 bg-gray-200 flex items-center justify-center relative overflow-hidden">
                  <FastfoodIcon style={{ fontSize: 60, color: '#9ca3af' }} />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition"></div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">Veg</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">₹{item.price}</span>
                    {cart[item.id] ? (
                      <div className="flex items-center gap-3 bg-indigo-50 rounded-lg px-2 py-1">
                        <button onClick={() => updateCart(item, -1)} className="text-indigo-600 hover:text-indigo-800"><RemoveCircleIcon /></button>
                        <span className="font-bold w-4 text-center">{cart[item.id].qty}</span>
                        <button onClick={() => updateCart(item, 1)} className="text-indigo-600 hover:text-indigo-800"><AddCircleIcon /></button>
                      </div>
                    ) : (
                      <button
                        onClick={() => updateCart(item, 1)}
                        className="border border-indigo-600 text-indigo-600 px-4 py-1.5 rounded-lg hover:bg-indigo-600 hover:text-white transition font-semibold"
                      >
                        ADD
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Sidebar */}
          <div className="w-full md:w-80 bg-white rounded-xl shadow-lg border border-gray-100 sticky top-4 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ShoppingCartIcon /> Your Order
            </h3>

            {cartCount === 0 ? (
              <p className="text-gray-400 text-center py-8">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">
                  {Object.values(cart).map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div>
                        <span className="font-semibold block text-gray-800">{item.name}</span>
                        <span className="text-gray-500">₹{item.price} x {item.qty}</span>
                      </div>
                      <span className="font-bold text-gray-800">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span className="text-indigo-600">₹{cartTotal}</span>
                  </div>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 shadow-md"
                >
                  PLACE ORDER
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default FoodonTrain