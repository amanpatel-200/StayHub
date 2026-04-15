
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from "react";
import { authDataContext } from "./AuthContext";
import { UserDataContext } from "./UserContext";
export const bookingDataContext = createContext();
import axios from"axios"
import { ListingDataContext } from "./ListingContext";
import { toast } from "react-toastify";

const BookingContext = ({children}) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [total, setTotal] = useState(0);
  const [night, setNight] = useState(0);
  let {serverUrl} = useContext(authDataContext)
  let {getCurrentUser} = useContext(UserDataContext);
  let{getListing} = useContext(ListingDataContext)
  const [bookingData, setBookingData] = useState([]);
  const [bookings, setBookings] = useState([]);
  const[loading,setLoading] = useState(false);
  const [cancel,setCancel] = useState(false)
    const handleBooking = async(id , navigate)=>{
      setLoading(true)
        try {
          let result = await axios.post(`${serverUrl}/api/booking/create/${id}`,{
            checkIn,checkOut,totalRent:total
          },{withCredentials:true})
          await getCurrentUser();
          await getListing();
          setBookingData(result.data);
          toast.success("Booking Successfully")
          
         
           setCheckIn("")
           setCheckOut("")
           setLoading(false);
           navigate('/booking')
            
        } catch (error) {
          
          toast.error(error.response.data.message)
        
          setBookingData(null);
          setLoading(false)
        }
    }
    const cancelBooking = async (id)=>{
    setCancel(true)
    try {
      let result  = await axios.delete(`${serverUrl}/api/booking/cancel/${id}`,
      {withCredentials:true}
     )
     await getCurrentUser();
     await getListing();
     await fetchBookings();
    toast.success(result.data.message)
     setCancel(false);
    } catch(error){
      toast.error(error.response.data.message)
      setCancel(false)
    }
  }
 const fetchBookings = async () => {
   try {
    const res = await axios.get(`${serverUrl}/api/booking/getBooking`,
      {withCredentials:true}
    );
    setBookings(res.data.bookings);
  } catch(error){
    console.log(error)
  }
  };
 useEffect(() => {
  const load = async () => {
    await fetchBookings();
  };
  load();
}, []);
  let value = {
    checkIn, setCheckIn,
    checkOut, setCheckOut,
    total, setTotal,
    night, setNight,
    handleBooking,
    bookingData , setBookingData,
    cancelBooking,
    fetchBookings,
    bookings, setBookings,
    loading,setLoading,
    cancel,setCancel
  };
  return (
    <div>
      <bookingDataContext.Provider value={value}>
        {children}
      </bookingDataContext.Provider>
    </div>
  );
};

export default BookingContext;
