import React, { useState, useContext } from "react";
import { bookingDataContext } from "../context/BookingContext";
const ManageBookings = () => {
  const { bookings, cancelBooking,cancel } = useContext(bookingDataContext);
  const [selectedBooking, setSelectedBooking] = useState(null);
  if (!bookings || bookings.length === 0) {
    return (
      <h2 className="text-center text-xl mt-10 text-gray-500">
        No bookings found
      </h2>
    );   
  } 
  return (
           
   <div className="p-6 relative ">
      <h1 className="text-3xl font-bold text-center mb-8">Manage Bookings</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-1">
              {booking.listing?.title}
            </h2>
            <p className="text-gray-500 mb-3">📍 {booking.listing?.city}</p>
            <p className="text-sm">
              📅 {new Date(booking.checkIn).toDateString()}
            </p>
            <p className="text-sm">
              📅 {new Date(booking.checkOut).toDateString()}
            </p>
            <p className="text-sm">👤 {booking.guest?.name}</p>
            <p className="text-green-600 font-semibold mb-3">
              ₹{booking.totalRent}
            </p>
            <button
              onClick={() => setSelectedBooking(booking)}
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
            >
              Cancel Booking
            </button>
          </div>
        ))}
      </div>
      {selectedBooking && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/20 bg-opacity-40">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[300px]">
            <h2 className="text-lg font-semibold text-center mb-4">
              Cancel Booking?
            </h2>
            <p className="text-center mb-4 text-gray-600">
              Are you sure you want to cancel this booking?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  cancelBooking(selectedBooking._id);
                  setSelectedBooking(null);
                }}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                {cancel?"Please Wait":"Yes"}
              </button>
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default ManageBookings;
