import React, { useContext, useEffect, useState } from "react";
import logo from "../../assets/logo3.png";
import { IoIosSearch } from "react-icons/io";
import { MdDehaze } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { UserDataContext } from "../context/UserContext";
import { ListingDataContext } from "../context/ListingContext";

const Navbar = () => {
  const [showpopup, setShowpopup] = useState(false);
  const navigate = useNavigate();
  let { serverUrl } = useContext(authDataContext);
  let { userData, setUserData } = useContext(UserDataContext);
  const [cate, setCate] = useState();
  let [input, setInput] = useState("");
  const { data, setListingNewdata, handleSearch, search , handleViewCard} =
    useContext(ListingDataContext);
  const handleLogout = async () => {
    try {
      // eslint-disable-next-line no-unused-vars
      let result = await axios.post(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      
    } catch (error) {
      console.log(error);
    }
  };
  const handleCategory = (category) => {
    setCate(category);
    if (category == "trending") {
      setListingNewdata(data);
    } else {
      setListingNewdata(data.filter((list) => list.category == category));
    }
  };
  const handleClick = (id) => {
    if (userData) {
      handleViewCard(id, navigate);
    } else {
      navigate("/login");
    }
  };
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      handleSearch(input); // 
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [input]);

  return (
    <div className="w-screen border-b border-[#dcdcdc] sticky top-0 z-100 bg-white">
      <div className="max-w-350 mx-auto h-18 flex items-center justify-between px-5">
        <div>
          <img className="w-32.5 h-35 object-contain" src={logo} alt="logo" />
        </div>
        <div className="relative w-87.5 hidden md:block">
          <input
            type="text"
            placeholder="Start Your Search"
            className="w-full pl-4 pr-12 py-2.5 border border-[#bdbaba] rounded-full outline-none text-[16px]"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
          <div className="absolute  right-2 top-1/2 -translate-y-1/2 bg-[#FF5A5F] p-2 rounded-full cursor-pointer">
            <IoIosSearch className="text-white w-5 h-5 " />
          </div>
          {search?.length > 0 && input && (
  <div className="absolute top-[115%] left-0 w-full z-50 flex justify-center">
    <div className="w-full max-h-80 overflow-y-auto flex flex-col bg-white rounded-2xl border shadow-xl">
      {search.map((item) => (
        <div
          key={item._id}
          onClick={()=>handleClick(item._id)}
          
          className="px-4 py-3 border-b hover:bg-gray-100 cursor-pointer"
        >
          <div className="font-medium">{item.title}</div>
          <div className="text-sm text-gray-500">
            {item.landmark}, {item.city}
          </div>
        </div>
      ))}
    </div>
  </div>
)}
        </div>
        <div className="flex items-center gap-4 text-[16px] relative">
          <span className="whitespace-nowrap  hidden md:block">
            List Your Home
          </span>
          <div className="flex items-center gap-2 border border-gray-400 rounded-full px-3 py-1 cursor-pointer">
            <button
              className="flex gap-2 px-3 py-1 cursor-pointer"
              onClick={() => setShowpopup((prev) => !prev)}
            >
              <span>
                <MdDehaze className="text-[22px]" />
              </span>
              {userData == null && (
                <span>
                  <CgProfile className="text-[22px]" />
                </span>
              )}
              {userData && (
                <span className="w-[25px] h-[23px] bg-[#080808] text-white rounded-full flex items-center justify-center">
                  {userData?.name?.slice(0, 1) || "U"}
                </span>
              )}
            </button>
            {showpopup && (
              <div className="w-[220px] h-[250px] absolute bg-slate-50 top-[110%] right-[10%] border border-[#aaa9a9] rounded-2xl z-10">
                <ul className="w-full h-full text-4.5 flex items-start justify-around flex-col py-2.5">
                  {!userData && (
                    <li
                      className="w-full px-3.5 py-2.5 hover:bg-[#f4f3f3] cursor-pointer "
                      onClick={() => navigate("/login")}
                    >
                      Login
                    </li>
                  )}
                  {userData && (
                    <li
                      className="w-full px-3.5 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
                      onClick={handleLogout}
                    >
                      Logout
                    </li>
                  )}
                  <div className="w-full h-0.5 bg-slate-300"></div>
                  <li
                    className="w-full px-3.5 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
                    onClick={() => navigate("/listingpage1")}
                  >
                    List Your Home
                  </li>
                  <li
                    className="w-full px-3.5 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
                    onClick={() => navigate("/mylisting")}
                  >
                    My Listing
                  </li>
                  <li
                    className="w-full px-3.5 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
                    onClick={() => navigate("/managebooking")}
                  >
                    Manage Bookings
                  </li>
                  <li
                    className="w-full px-3.5 py-2.5 hover:bg-[#f4f3f3] cursor-pointer"
                    onClick={() => navigate("/mybooking")}
                  >
                    My Booking
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="relative w-full block md:hidden">
        <input
          type="text"
          placeholder="Start Your Search"
          className="w-full pl-4 pr-12 py-2.5 border border-[#bdbaba] rounded-full outline-none text-[16px]"
           onChange={(e) => setInput(e.target.value)}
            value={input}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#FF5A5F] p-2 rounded-full cursor-pointer">
          <IoIosSearch className="text-white w-5 h-5 " />
        </div>
       {search?.length > 0 && input && (
  <div className="absolute top-[115%] left-0 w-full z-50 flex justify-center">
    <div className="w-full max-h-[320px] overflow-y-auto flex flex-col bg-white rounded-2xl border shadow-xl">
      {search.map((item) => (
        <div
          key={item._id}
          onClick={() => navigate(`/listing/${item._id}`)}
          className="px-4 py-3 border-b hover:bg-gray-100 cursor-pointer"
        >
          <div className="font-medium">{item.title}</div>
          <div className="text-sm text-gray-500">
            {item.landmark}, {item.city}
          </div>
        </div>
      ))}
    </div>
  </div>
)}
      </div>
      <div className="w-full h-21 bg-white flex items-start overflow-auto p-4 justify-start md:justify-center cursor-pointer gap-10">
        <div
          className="flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px]"
          onClick={() => {
            handleCategory("trending");
            setCate("");
          }}
        >
          <MdWhatshot className="w-7.5 h-7.5  text-black" />
          <h3>Trending</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "villa" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("villa")}
        >
          <GiFamilyHouse className="w-7.5 h-7.5  text-black" />
          <h3>Villa</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "room" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("room")}
        >
          <MdBedroomParent className="w-7.5 h-7.5  text-black" />
          <h3>Room</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "PoolHouse" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("poolHouse")}
        >
          <MdOutlinePool className="w-7.5 h-7.5  text-black" />
          <h3>Pool House</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "cabins" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("cabins")}
        >
          <GiWoodCabin className="w-7.5 h-7.5  text-black" />
          <h3>Cabins</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "shops" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("shops")}
        >
          <SiHomeassistantcommunitystore className="w-7.5 h-7.5  text-black" />
          <h3>Shops</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "pg" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("pg")}
        >
          <IoBedOutline className="w-7.5 h-7.5  text-black" />
          <h3>PG</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "farmHouse" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("farmHouse")}
        >
          <FaTreeCity className="w-7.5 h-7.5  text-black" />
          <h3>Farm House</h3>
        </div>
        <div
          className={`flex items-center justify-center flex-col hover:border-b-2 border-[#a6a5a5] text-[13px] ${cate == "flat" ? "border-b border-[#a6a5a5]" : ""}`}
          onClick={() => handleCategory("flat")}
        >
          <BiBuildingHouse className="w-7.5 h-7.5  text-black" />
          <h3>Flat</h3>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
