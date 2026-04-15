import React from "react";
import { useContext } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ListingDataContext } from "../context/ListingContext";
const Listingpage1 = () => {
  const navigate = useNavigate();
  let {title , setTitle,
    description,setDescription,
    setFrontedImage1,
    setFrontedImage2,
    setFrontedImage3,
    setBackendImage1,
    setBackendImage2,
    setBackendImage3,
    rent , setRent,
    city, setCity,
    landmark, setLandmark} = useContext(ListingDataContext);
    const handleImage1= (e)=>{
      let file = e.target.files[0];
      setBackendImage1(file);
      setFrontedImage1(URL.createObjectURL(file)); 
    }
    const handleImage2= (e)=>{
      let file = e.target.files[0];
      setBackendImage2(file);
      setFrontedImage2(URL.createObjectURL(file)); 
    }
    const handleImage3= (e)=>{
      let file = e.target.files[0];
      setBackendImage3(file);
      setFrontedImage3(URL.createObjectURL(file)); 
    }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <FaArrowLeft
            className="cursor-pointer bg-[#d32646] text-white rounded-full w-8 h-8 p-1"
            size={20}
            onClick={() => navigate("/")}
          />
          <h2 className="text-lg font-semibold text-gray-800">
            Setup your Home
          </h2>
        </div>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={(e)=>{e.preventDefault()
            navigate("/listingpage2")}
          }
        >
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              type="text"
              name="title"
              className="mt-1 w-full border rounded-lg p-2"
              placeholder="Enter title"
              required
              onChange={(e)=>setTitle(e.target.value)}
              value={title}
            />
          </div>
           
          <div>
            <label className="block text-sm font-medium">Rent</label>
            <input
              type="number"
              name="rent"
              className="mt-1 w-full border rounded-lg p-2"
              placeholder="Enter rent"
              onChange={(e)=>setRent(e.target.value)}
              value={rent}
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              className="mt-1 w-full border rounded-lg p-2"
              rows="3"
              placeholder="Enter description"
              onChange={(e)=>setDescription(e.target.value)}
              value={description}
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium">City</label>
            <input
              type="text"
              name="city"
              className="mt-1 w-full border rounded-lg p-2"
              placeholder="City"
              onChange={(e)=>setCity(e.target.value)}
              value={city}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Landmark</label>
            <input
              type="text"
              name="landmark"
              className="mt-1 w-full border rounded-lg p-2"
              placeholder="Nearby landmark"
              onChange={(e)=>setLandmark(e.target.value)}
              value={landmark}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Upload Image1</label>
            <input type="file" multiple className="mt-1 w-full border rounded p-1 cursor-pointer" 
              required
              onChange={handleImage1}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Upload Image2</label>
            <input type="file" className="mt-1 w-full border rounded p-1 cursor-pointer"
             required
             onChange={handleImage2}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Upload Image3</label>
            <input type="file" className="mt-1 w-full border rounded p-1 cursor-pointer" 
            required
            onChange={handleImage3}
            />
          </div>
          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
             
              className="w-full bg-[#d32646] text-white py-2 rounded-lg hover:bg-gray-800"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Listingpage1;
