import React, { useContext, useState } from "react";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import {authDataContext} from "../context/AuthContext"
import axios from "axios"
import { UserDataContext } from "../context/UserContext";
import { bookingDataContext } from "../context/BookingContext";
import { toast } from "react-toastify";
const Login = () => {
const [show, setShow] = useState(false);
 let { serverUrl,loading,setLoading } = useContext(authDataContext);
 let {getCurrentUser} = useContext(UserDataContext)
 let{fetchBookings} = useContext(bookingDataContext)
  const navigate = useNavigate();
  let{setUserData} = useContext(UserDataContext);
  const [input, setInput] = useState({
    
    email: "",
    password: "",
  });
  
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const sumbitHandler = async (e)=>{
      e.preventDefault();
       setLoading(true);
      try {
        const res = await axios.post(`${serverUrl}/api/auth/login`,{
        
        email: input.email,
        password: input.password,
      },{
          headers:{'Content-Type': 'application/json'},
          withCredentials: true,
        });
        setLoading(false);
        setUserData(res.data.user);
        await getCurrentUser();
        await fetchBookings();
        
        if(res.data.success){
          toast.success("Login Successfully")
          
          
        }
        navigate("/");
      } catch (error) {
        setLoading(false)
        toast.error(error.response.data.message)
      }
  }
  return (
    <div className="w-screen h-screen flex items-center justify-center">
          <form
            onSubmit={sumbitHandler}
            className="max-w-225 w-[90%] h-150 flex items-center justify-center flex-col md:items-start gap-2.5"
          >
            <h1 className="text-3xl text-black font-bold">Welcome to StayHub</h1>
            
            <div className="w-[90%] flex items-start justify-start flex-col gap-2.5">
              <label htmlFor="email" className="text-[20px]">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter Email"
                id="email"
                name = "email"
                value={input.email}
                onChange={changeEventHandler}
                className=" w-[90%] h-10 border-2 border-gray-500 rounded-lg text-xl p-4 px-12.5 py-2.5 outline-none"
              />
            </div>
            <div className="w-[90%] flex items-start justify-start flex-col gap-2.5 relative">
              <label htmlFor="password" className="text-[20px]">
                Password
              </label>
              <input
                type={show ? "text" : "password"}
                placeholder="Enter Password"
                id="Password"
                name = "password"
                value={input.password}
                onChange={changeEventHandler}
                className=" w-[90%] h-10 border-2 border-gray-500 rounded-lg text-xl p-4 px-12.5 py-2.5 outline-none"
              />
              {!show && <IoMdEye
               className="w-5.5 h-5.5 absolute right-[12%] bottom-2.5" 
               onClick={()=>setShow(prev=>!prev)}
               />}
              {show && <IoMdEyeOff 
              className="w-5.5 h-5.5 absolute right-[12%] bottom-2.5"
              onClick={()=>setShow(prev=>!prev)}
              />}
            </div>
            <button className="bg-[#d32646] w-1/2 p-2 text-white text-xl rounded-md mx-30 mt-9 cursor-pointer hover:bg-gray-800 disabled={loading}">
              {loading?"Please Wait":"Login"}
            </button>
            <span className='text-sm'>Don't have an account? <Link to="/signup" className='text-blue-600'>Signup</Link></span>
          </form>
        </div>
  )
}

export default Login