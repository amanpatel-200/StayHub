import React, { useContext } from 'react'
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";
import Card from "../shared/Card";
const MyBooking = () => {
  const navigate = useNavigate();
  let{userData} = useContext(UserDataContext);
       
  return (
    <div className="w-screen min-h-screen flex items-center justify-start flex-col gap-12.5 relative">
      <div className="cursor-pointer bg-[#d32646] text-white w-10 h-10 absolute top-[10%] left-5 rounded-[50%] flex items-center justify-center">
        <FaArrowLeft
          className="w-[25px] h-[25px] text-white"
          onClick={() => navigate("/")}
        /> 
      </div>
      <div className="w-[50%] h-[10%] border-2 border-[#908c8c] p-15px flex items-center justify-center text-[30px] rounded-md text-[#613b3b] font-semibold mt-5 md:w-[600px]">
       MY Booking 
      
      </div>
      <div className="w-full h-[90%] flex items-center justify-center gap-[25px] flex-wrap mt-[30px]">
       {userData?.booking?.map((list) => {
         
   return (
     <Card
       key={list._id}
       title={list.title}
       landmark={list.landmark}
       city = {list.city}
       rent = {list.rent}
       image1={list.image1}
       image2={list.image2}
       image3 ={list.image3}
       ratings = {list.ratings}
       isBooked = {list.isBooked}
       host  = {list.host}

     />
   )
})}
    </div>
       
    </div>
  );
}

export default MyBooking