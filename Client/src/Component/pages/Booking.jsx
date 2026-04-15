/* eslint-disable no-unused-vars */
import React, { useContext, useState } from 'react'
import { GiConfirmed } from "react-icons/gi";
import { bookingDataContext } from '../context/BookingContext';

import { useNavigate } from 'react-router-dom';
import Star from './Star';
import axios from 'axios';
import { authDataContext } from '../context/AuthContext';
import { UserDataContext } from '../context/UserContext';
import { ListingDataContext } from '../context/ListingContext';
const Booking = () => {
  const navigate = useNavigate();
    let {bookingData} = useContext( bookingDataContext)
    let {serverUrl} = useContext(authDataContext)
    const [star,setStar] = useState()
    let{getCurrentUser} = useContext(UserDataContext)
    let{getListing} = useContext(ListingDataContext)
    let{cardDetails} = useContext(ListingDataContext)
    const handleStar = async(value)=>{
     setStar(value)
    
    }
    const handleRating = async(id)=>{
      try {
        let result = await axios.post(`${serverUrl}/api/listing/ratings/${id}`,{
          ratings:star
        },{withCredentials:true})
        await getListing();
        await getCurrentUser();
      
        navigate("/")
      } catch (error) {
        console.log(error)
      }
    }
  return (
  <div className="min-h-screen bg-slate-200 flex flex-col items-center justify-center p-4 gap-8">

    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-10">
      <div className="flex flex-col items-center text-center gap-4 border-b pb-6">
        <GiConfirmed className="w-24 h-24 text-green-600" />
        <h1 className="text-3xl font-bold text-gray-800">Booking Confirmed</h1>
        <p className="text-gray-500 text-sm">Your reservation has been successfully completed</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 text-gray-700 text-lg">
        <div className="flex flex-col gap-1">
          <span className="text-gray-400 text-sm">Booking ID</span>
          <span className="font-semibold break-all">{bookingData?.booking?._id}</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-gray-400 text-sm">Host Email</span>
          <span className="font-semibold break-all">{bookingData?.booking?.host?.email}</span>
        </div>

        <div className="flex flex-col gap-1 md:col-span-2">
          <span className="text-gray-400 text-sm">Total Rent</span>
          <span className="font-bold text-2xl text-[#d32646]">
            ₹ {bookingData?.booking?.totalRent}
          </span>
        </div>
      </div>
    </div>

    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-10 flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold text-gray-800">Rate Your Stay</h2>
      <p className="text-gray-500 text-sm text-center">
        Your feedback helps other users choose better stays
      </p>

      <div className="text-xl font-semibold text-gray-700">
        {star ? `${star} Out of 5 Ratings` : "Select Rating"}
      </div>

      <Star onRate={handleStar} />

      <button 
      className="mt-2 bg-[#d32646] hover:bg-gray-800 transition text-white py-3 px-10 rounded-lg font-semibold shadow-md"
      onClick={()=> handleRating(cardDetails._id)}
      >
        Submit Review
      </button>
    </div>

    <button
      onClick={() => navigate('/')}
      className="bg-[#d32646] hover:bg-gray-800 transition text-white py-3 px-12 rounded-lg font-semibold shadow-md"
    >
      Back To Home
    </button>

  </div>
);
}

export default Booking