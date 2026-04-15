import React, { useContext } from "react";
import { UserDataContext } from "../context/UserContext";
import { ListingDataContext } from "../context/ListingContext";
import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";


const Card = ({
  title,
  rent,
  city,
  landmark,
  id,
  image1,
  image2,
  image3,
  ratings,
 
}) => {
  let { userData } = useContext(UserDataContext);
  let { handleViewCard } = useContext(ListingDataContext);
  const navigate = useNavigate();

  const handleClick = () => {
    if (userData) {
      handleViewCard(id, navigate);
    } else {
      navigate("/login");
    }
  };
  return (
    <div
      className="w-[330px] max-w-[85%] h-[400px] flex items-start justify-start relative flex-col rounded-lg cursor-pointer border-2 border-slate-200 p-2"
      onClick={handleClick}
    >
      <div className="w-full h-[55%] bg-[#2e2d2d] rounded-lg overflow-auto flex">
        <img src={image1} alt="" className="w-full shrink-0" />
        <img src={image2} alt="" className="w-full shrink-0" />
        <img src={image3} alt="" className="w-full shrink-0" />
      </div>
      <div className="w-full h-[33%] py-5 flex flex-col gap-0.5">
        <div className="flex items-center justify-between">
          <span className="w-[80%] text-ellipsis overflow-hidden font-semibold text-nowrap text-[#4a3434]">
            In{landmark.toUpperCase()},{city.toUpperCase()}
          </span>
          <span className="flex items-center justify-center gap-[5px]">
            <FaStar className="text-[#d32646]" />
            {ratings}
          </span>
        </div>

        <span className="text-[15px] w-[80%] text-ellipsis overflow-hidden text-nowrap">
          {title.toUpperCase()}
        </span>
        <span className="text-[16px] font-semibold text-[#d32646]">
          ₹{rent}/day
        </span>
      </div>
      <button
            className="px-3 py-2 bg-[#d32646] text-white text-lg font-medium rounded-lg shadow-md hover:bg-[#b61f3a] hover:scale-105 transition cursor-pointer"
            onClick={()=>navigate('/viewcard')}
          >
           View Details
          </button>
    </div>
  );
};

export default Card;
