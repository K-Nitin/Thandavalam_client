import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
    const [bookings, setBookings] = useState([]);

    const addBooking = (booking) => {
        setBookings(prev => [...prev, { ...booking, food: [] }]);
    };

    const updateBookingFood = (pnr, foodItems, cartTotal) => {
        setBookings(prev => prev.map(booking => {
            if (booking.pnr === pnr) {
                // Merge new food items with existing ones or just append
                const updatedFood = [...booking.food, ...foodItems];
                return { ...booking, food: updatedFood };
            }
            return booking;
        }));
    };

    const getBooking = (pnr) => {
        return bookings.find(b => b.pnr === pnr);
    };

    return (
        <BookingContext.Provider value={{ bookings, addBooking, updateBookingFood, getBooking }}>
            {children}
        </BookingContext.Provider>
    );
};
