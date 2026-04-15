import React, { useContext } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { ListingDataContext } from "../context/ListingContext";

const ListingPage2 = () => {
  const navigate = useNavigate();

  let { category, setCategory } = useContext(ListingDataContext);

  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Navbar */}
      <div className="flex items-center  justify-between gap-4 px-6 py-4 border-b bg-white">
        <FaArrowLeft
          className="cursor-pointer bg-[#d32646] text-white rounded-full w-8 h-8 p-1"
          onClick={() => navigate("/listingpage1")}
        />
        <h2 className="text-lg font-semibold bg-[#d32646] text-white rounded-full p-2">
          Setup your Home
        </h2>
      </div>
      <div className="flex items-center justify-center mt-4">
        <h1 className="text-2xl">Which Describe You Best?</h1>
      </div>

      {/* Center Section */}
      <div className="flex justify-center items-center mt-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "flat"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("flat")}
          >
            <BiBuildingHouse className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">Flat</h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "room"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("room")}
          >
            <MdBedroomParent className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">Room</h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "PoolHouse"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("PoolHouse")}
          >
            <MdOutlinePool className=" w-7.5 h-7.5 text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">
              {" "}
              Pool House
            </h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "cabins"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("cabins")}
          >
            <GiWoodCabin className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">Cabins</h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "shops"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("shops")}
          >
            <SiHomeassistantcommunitystore className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">Shops</h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "pg"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("pg")}
          >
            <IoBedOutline className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">PG</h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
  ${
    category === "farmHouse"
      ? "border-2 border-[#d32646]"
      : "hover:border-b-2 hover:border-[#d32646]"
  }`}
            onClick={() => setCategory("farmHouse")}
          >
            <FaTreeCity className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">
              Farm House
            </h3>
          </div>

          <div
            className={`flex flex-col items-center justify-center gap-2 p-6 w-28 h-28 bg-white rounded-xl shadow cursor-pointer transition
            ${
              category === "villa"
                ? "border-2 border-[#d32646]"
                : "hover:border-b-2 hover:border-[#d32646]"
            }`}
            onClick={() => setCategory("villa")}
          >
            <GiFamilyHouse className="text-3xl text-gray-800" />
            <h3 className="text-[13px] font-medium text-gray-700">Villa</h3>
          </div>
        </div>
      </div>
      <div className=" flex justify-center mt-4">
        <button
          disabled={!category}
        
          onClick={() => navigate("/listingpage3")}
          className={`w-[50%] py-2 rounded-lg text-white transition
            ${
              category
                ? "bg-[#d32646] hover:bg-gray-800"
                : "bg-gray-400 cursor-not-allowed"
            }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ListingPage2;
