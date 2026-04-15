import React, { useContext } from "react";
import { ListingDataContext } from "../context/ListingContext";
import { FaArrowLeft } from "react-icons/fa";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { RxCross2 } from "react-icons/rx";
import { authDataContext } from "../context/AuthContext";
import { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { bookingDataContext } from "../context/BookingContext";
const ViewCard = () => {
  let { cardDetails } = useContext(ListingDataContext);
  let { userData } = useContext(UserDataContext);
  let { serverUrl } = useContext(authDataContext);
  const navigate = useNavigate();
  let [updatePopUp, setUpdatPopUp] = useState(false);
  let [bookingPopUp, setBookingPopUp] = useState(false);
  let [minDate, setMinDate] = useState("");
  const [title, setTitle] = useState(cardDetails.title);
  const [description, setDescription] = useState(cardDetails.description);
  const [rent, setRent] = useState(cardDetails.rent);
  const [city, setCity] = useState(cardDetails.city);
  const [landmark, setLandmark] = useState(cardDetails.landmark);
  const [backendImage1, setBackendImage1] = useState(null);
  const [backendImage2, setBackendImage2] = useState(null);
  const [backendImage3, setBackendImage3] = useState(null);

  let { updating, setUpdating, deleting, setDeleting } =
    useContext(ListingDataContext);

  let {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    total,
    setTotal,
    night,
    setNight,
    handleBooking,
    loading,
  } = useContext(bookingDataContext);

  useEffect(() => {
    if (checkIn && checkOut) {
      let inDate = new Date(checkIn);
      let outDate = new Date(checkOut);
      let n = (outDate - inDate) / (24 * 60 * 60 * 1000);
      setNight(n);

      if (n > 0) {
        const rentTotal = cardDetails.rent * n;
        const tax = rentTotal * 0.07;
        const charge = rentTotal * 0.03;

        setTotal(rentTotal + tax + charge);
      } else {
        setTotal(0);
      }
    }
  }, [cardDetails.rent, checkIn, checkOut]);

  const handleUpdateListing = async () => {
    setUpdating(true);
    try {
      let formdata = new FormData();
      formdata.append("title", title);
      formdata.append("description", description);
      if (backendImage1) {
        formdata.append("image1", backendImage1);
      }
      if (backendImage2) {
        formdata.append("image2", backendImage2);
      }
      if (backendImage3) {
        formdata.append("image3", backendImage3);
      }
      formdata.append("rent", rent);
      formdata.append("city", city);
      formdata.append("landmark", landmark);

      // eslint-disable-next-line no-unused-vars
      const result = await axios.post(
        `${serverUrl}/api/listing/update/${cardDetails._id}`,
        formdata,
        { withCredentials: true },
      );

    

      navigate("/");

      setTitle("");
      setDescription("");

      setBackendImage1(null);
      setBackendImage2(null);
      setBackendImage3(null);
      setRent("");
      setCity("");
      setLandmark("");
    } catch (error) {
      console.log(error);
    } finally {
      setUpdating(false);
    }
  };
  const handleDeleteListing = async () => {
    try {
      setDeleting(true);
      // eslint-disable-next-line no-unused-vars
      const result = await axios.delete(
        `${serverUrl}/api/listing/deletelisting/${cardDetails._id}`,

        { withCredentials: true },
      );
     
      navigate("/");
    } catch (error) {
      console.log(error);
    } finally {
      setDeleting(false);
    }
  };
  const handleImage1 = (e) => {
    let file = e.target.files[0];
    setBackendImage1(file);
  };
  const handleImage2 = (e) => {
    let file = e.target.files[0];
    setBackendImage2(file);
  };
  const handleImage3 = (e) => {
    let file = e.target.files[0];
    setBackendImage3(file);
  };

  useEffect(() => {
    let today = new Date().toISOString().split("T")[0];
    setMinDate(today);
  }, []);
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <FaArrowLeft
            className="cursor-pointer bg-[#d32646] text-white rounded-full w-9 h-9 p-2 hover:scale-105 transition"
            onClick={() => navigate("/")}
          />

          <h1 className="text-base md:text-2xl font-semibold text-[#272727] text-center">
            {`In ${cardDetails.landmark?.toUpperCase()}, ${cardDetails.city?.toUpperCase()}`}
          </h1>

          <div className="w-9" />
        </div>
      </div>

      {/* Image Section */}
      <div className="w-full max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 w-full h-[350px] md:h-[500px] overflow-hidden rounded-2xl shadow-md border">
          <img
            src={cardDetails.image1}
            alt="Main"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex md:flex-col gap-4">
          <div className="w-full h-[170px] md:h-60 overflow-hidden rounded-2xl shadow-md border">
            <img
              src={cardDetails.image2}
              alt="Second"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full h-[170px] md:h-60 overflow-hidden rounded-2xl shadow-md border">
            <img
              src={cardDetails.image3}
              alt="Third"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="w-full max-w-7xl mx-auto px-4 mt-8 space-y-4">
        <h2 className="text-xl md:text-2xl font-semibold text-[#272727]">
          {`${cardDetails.title?.toUpperCase()}, ${cardDetails.category?.toUpperCase()},${cardDetails.city.toUpperCase()} ${cardDetails.landmark?.toUpperCase()}`}
        </h2>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          {cardDetails.description.toUpperCase()}
        </p>

        <div className="text-2xl md:text-3xl font-bold text-[#272727]">
          {`Rs. ${cardDetails.rent} / day`}
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 mt-8 mb-12 flex justify-start items-center gap-4 ">
        {userData?._id === cardDetails?.host && (
          <button
            className="px-8 py-3 bg-[#d32646] text-white text-lg font-medium rounded-lg shadow-md hover:bg-[#b61f3a] hover:scale-105 transition cursor-pointer"
            onClick={() => setUpdatPopUp((prev) => !prev)}
          >
            Edit Listing
          </button>
        )}

        {userData?._id !== cardDetails?.host && (
          <button
            className="px-8 py-3 bg-[#d32646] text-white text-lg font-medium rounded-lg shadow-md hover:bg-[#b61f3a] hover:scale-105 transition cursor-pointer"
            onClick={() => setBookingPopUp((prev) => !prev)}
          >
           Reserve Now
          </button>
        )}
      </div>

      {/* Update Listing Page*/}
      {updatePopUp && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4">
          <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-6 relative overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Update Listing
              </h2>

              <RxCross2
                className="cursor-pointer bg-red-500 text-white rounded-full w-8 h-8 p-1 hover:scale-110 transition"
                onClick={() => setUpdatPopUp(false)}
              />
            </div>

            <form
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Title
                </label>
                <input
                  type="text"
                  className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none"
                  placeholder="Enter title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Rent
                </label>
                <input
                  type="number"
                  className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none"
                  placeholder="Enter rent"
                  required
                  value={rent}
                  onChange={(e) => setRent(e.target.value)}
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-600">
                  Description
                </label>
                <textarea
                  rows="3"
                  className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none"
                  placeholder="Enter description"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  City
                </label>
                <input
                  type="text"
                  className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none"
                  placeholder="City"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Landmark
                </label>
                <input
                  type="text"
                  className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none"
                  placeholder="Nearby landmark"
                  required
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Upload Image 1
                </label>
                <input
                  type="file"
                  className="mt-1 w-full border rounded-lg p-2 cursor-pointer"
                  onChange={handleImage1}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Upload Image 2
                </label>
                <input
                  type="file"
                  className="mt-1 w-full border rounded-lg p-2 cursor-pointer"
                  onChange={handleImage2}
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-600">
                  Upload Image 3
                </label>
                <input
                  type="file"
                  className="mt-1 w-full border rounded-lg p-2 cursor-pointer"
                  onChange={handleImage3}
                />
              </div>

              <div className="md:col-span-2 mt-4 flex flex-wrap justify-center items-center gap-20 ">
                <button
                  type="submit"
                  className="w-[250px] bg-[#d32646] text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
                  onClick={handleUpdateListing}
                  disabled={updating}
                >
                  {updating ? "updating..." : "Updating Listing"}
                </button>
                <button
                  type="submit"
                  className="w-[250px] bg-[#d32646]  text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
                  onClick={handleDeleteListing}
                  disabled={deleting}
                >
                  {deleting ? "deleting..." : " Delete Listing"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {bookingPopUp && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4">
          <div className="w-full max-w-5xl bg-white rounded-xl shadow-xl p-6 relative overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
                Booking & Confirm
              </h2>

              <RxCross2
                className="cursor-pointer bg-red-500 text-white rounded-full w-8 h-8 p-1 hover:scale-110 transition"
                onClick={() => setBookingPopUp(false)}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <form
                className="flex flex-col gap-5 border rounded-xl p-5 shadow-sm"
                onSubmit={(e) => e.preventDefault()}
              >
                <h3 className="text-lg font-semibold text-gray-700">
                  Your Trip
                </h3>

                <div className="flex flex-col gap-1">
                  <label className="text-gray-600">CheckIn</label>
                  <input
                    type="date"
                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none"
                    required
                    min={minDate}
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                    }}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-gray-600">CheckOut</label>
                  <input
                    type="date"
                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-400 outline-none "
                    required
                    min={minDate}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  onClick={()=>handleBooking(cardDetails._id,navigate)}
                  className="mt-4 bg-[#d32646] text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled={loading}"
                >
                   {loading ? "Booking..." : "Confirm Booking"}
                </button>
              </form>

              <div className="flex flex-col  gap-4">
                <div className="border flex gap-2 rounded-xl overflow-hidden shadow-sm ">
                  <img
                    src={cardDetails?.image1}
                    alt="property"
                    className="w-70  rounded-2xl p-2 h-40 object-cover"
                  />

                  <div className="p-3">
                    <h1 className="text-base  md:text-2xl font-semibold text-[#272727] text-center">
                      {`In ${cardDetails.landmark?.toUpperCase()}, ${cardDetails.city?.toUpperCase()}`}
                    </h1>
                    <h1 className="text-base md:text-2xl font-semibold text-[#272727] text-center">
                      {`${cardDetails.title?.toUpperCase()}`}
                    </h1>
                    <h1 className="text-base md:text-2xl font-semibold text-[#272727] text-center">
                      {`${cardDetails.category?.toUpperCase()}`}
                    </h1>
                    <span className="flex items-center justify-center gap-[5px]">
                      <FaStar className="text-[#d32646]" />
                      {cardDetails.ratings}
                    </span>
                  </div>
                </div>

                <div className="border rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-gray-800 mb-2 ">
                    Booking Price -
                  </h3>
                  <p className="w-full flex justify-between items-center px-5">
                    <span className="font-semibold">
                      {`₹${cardDetails.rent} X ${night}days`}
                    </span>
                    <span>{cardDetails.rent * night}</span>
                  </p>
                  <p className="w-full flex justify-between items-center px-5 mt-2 ">
                    <span className="font-semibold">Tax</span>
                    <span>{(cardDetails.rent * night * 7) / 100}</span>
                  </p>
                  <p className="w-full flex justify-between items-center px-5 pb-4 mt-2  border-b-2">
                    <span className="font-semibold">StayHub Charge</span>
                    <span>{(cardDetails.rent * night * 3) / 100}</span>
                  </p>
                  <p className="w-full flex justify-between items-center px-5 pb-4 mt-2  border-b-2">
                    <span className="font-semibold">Total Price</span>
                    <span>{total}</span>
                  </p>

                  <div className="text-sm text-gray-600 space-y-1"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewCard;
