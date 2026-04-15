import React, { useContext } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ListingDataContext } from "../context/ListingContext";

const Listingpage3 = () => {
  const navigate = useNavigate();

  const {
    title,
    description,
    frontedImage1,
    frontedImage2,
    frontedImage3,
    rent,
    city,
    landmark,
    category,
    handleAddListing,
    adding,
  } = useContext(ListingDataContext);

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <FaArrowLeft
            className="cursor-pointer bg-[#d32646] text-white rounded-full w-9 h-9 p-2 hover:scale-105 transition"
            onClick={() => navigate("/listingpage2")}
          />

          <h1 className="text-base md:text-2xl font-semibold text-[#272727] text-center">
            {`In ${landmark?.toUpperCase()}, ${city?.toUpperCase()}`}
          </h1>

          <div className="w-9" />
        </div>
      </div>

      {/* Image Section */}
      <div className="w-full max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="md:col-span-2 w-full h-[350px] md:h-[500px] overflow-hidden rounded-2xl shadow-md border">
          <img
            src={frontedImage1}
            alt="Main"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex md:flex-col gap-4">
          <div className="w-full h-[170px] md:h-60 overflow-hidden rounded-2xl shadow-md border">
            <img
              src={frontedImage2}
              alt="Second"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full h-[170px] md:h-60 overflow-hidden rounded-2xl shadow-md border">
            <img
              src={frontedImage3}
              alt="Third"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="w-full max-w-7xl mx-auto px-4 mt-8 space-y-4">
        <h2 className="text-xl md:text-2xl font-semibold text-[#272727]">
          {`${title?.toUpperCase()}, ${category?.toUpperCase()}, ${landmark?.toUpperCase()}`}
        </h2>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          {description}
        </p>

        <div className="text-2xl md:text-3xl font-bold text-[#272727]">
          {`Rs. ${rent} / day`}
        </div>
      </div>

      {/* Button Section */}
      <div className="w-full max-w-7xl mx-auto px-4 mt-8 mb-12">
        <button
          onClick={() => handleAddListing(navigate)}
          disabled={adding}
          className={`w-full py-3 rounded-xl text-lg font-semibold shadow-md transition duration-300 ${
            adding
              ? "bg-gray-400 cursor-not-allowed text-white"
              : "bg-[#d32646] hover:bg-gray-800 text-white"
          }`}
        >
          {adding ? "Adding..." : "Add Listing"}
        </button>
      </div>

    </div>
  );
};

export default Listingpage3;