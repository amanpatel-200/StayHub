import React, { useContext, useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { authDataContext } from "../context/AuthContext";
import { UserDataContext } from "../context/UserContext";
import axios from "axios";
import { toast } from "react-toastify";

const Signup = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const { serverUrl, loading, setLoading } = useContext(authDataContext);
  const { setUserData } = useContext(UserDataContext);

  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          name: input.name,
          email: input.email,
          password: input.password,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        },
      );

      if (res.data.success) {
        setUserData(res.data.user);

        toast.success("Signup Successfully");

        navigate("/");
      }

      
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      toast.error("Signup Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={submitHandler}
        className="w-[90%] max-w-md bg-white shadow-lg rounded-2xl p-8 flex flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-center text-[#272727]">
          Welcome to StayHub
        </h1>

        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-lg font-medium">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={input.name}
            onChange={changeEventHandler}
            placeholder="Enter Name"
            required
            className="h-10 border border-gray-400 rounded-lg px-4 outline-none focus:border-[#d32646]"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-lg font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={input.email}
            onChange={changeEventHandler}
            placeholder="Enter Email"
            required
            className="h-10 border border-gray-400 rounded-lg px-4 outline-none focus:border-[#d32646]"
          />
        </div>

        <div className="flex flex-col gap-1 relative">
          <label htmlFor="password" className="text-lg font-medium">
            Password
          </label>
          <input
            type={show ? "text" : "password"}
            id="password"
            name="password"
            value={input.password}
            onChange={changeEventHandler}
            placeholder="Enter Password"
            required
            className="h-10 border border-gray-400 rounded-lg px-4 pr-10 outline-none focus:border-[#d32646]"
          />

          {show ? (
            <IoMdEyeOff
              className="absolute right-3 top-[38px] cursor-pointer text-gray-600"
              onClick={() => setShow(false)}
            />
          ) : (
            <IoMdEye
              className="absolute right-3 top-[38px] cursor-pointer text-gray-600"
              onClick={() => setShow(true)}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white text-lg font-semibold transition duration-300 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#d32646] hover:bg-gray-800"
          }`}
        >
          {loading ? "Please Wait..." : "Signup"}
        </button>

        <span className="text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Login
          </Link>
        </span>
      </form>
    </div>
  );
};

export default Signup;
