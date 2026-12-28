import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { authDataContext } from "./AuthContext";
import { toast } from "react-toastify";


// eslint-disable-next-line react-refresh/only-export-components
export const ListingDataContext = createContext();

const ListingContext = ({ children }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frontedImage1, setFrontedImage1] = useState(null);
  const [frontedImage2, setFrontedImage2] = useState(null);
  const [frontedImage3, setFrontedImage3] = useState(null);
  const [backendImage1, setBackendImage1] = useState(null);
  const [backendImage2, setBackendImage2] = useState(null);
  const [backendImage3, setBackendImage3] = useState(null);
  const [rent, setRent] = useState("");
  const [city, setCity] = useState("");
  const [landmark, setLandmark] = useState("");
  const [category, setCategory] = useState("");
  const [adding, setAdding] = useState(false);
   const [updating, setUpdating] = useState(false);
   const [deleting, setDeleting] = useState(false);
  const [data , setListingData] = useState([]);
  const [newdata , setListingNewdata] = useState([])
  const [cardDetails , setCardDetails] = useState(null);
  const [search , setSearch] = useState([]);
  const [loading, setLoading] = useState(true);
  const { serverUrl } = useContext(authDataContext);
  
  const handleAddListing = async (navigate) => {
    setAdding(true);
        try {
      let formdata = new FormData();
      formdata.append("title", title);
      formdata.append("description", description);
      formdata.append("image1", backendImage1);
      formdata.append("image2", backendImage2);
      formdata.append("image3", backendImage3);
      formdata.append("rent", rent);
      formdata.append("city", city);
      formdata.append("landmark", landmark);
      formdata.append("category", category);
      // eslint-disable-next-line no-unused-vars
      const result = await axios.post(
        `${serverUrl}/api/listing/add`,
        formdata,
        { withCredentials: true }
      );
      
      toast.success("Booking Successfully")
      navigate("/");
      setTitle("");
      setDescription("");
      setFrontedImage1(null);
      setFrontedImage2(null);
      setFrontedImage3(null);
      setBackendImage1(null);
      setBackendImage2(null);
      setBackendImage3(null);
      setRent("");
      setCity("");
      setLandmark("");
      setCategory("");
    } catch (error) {
      toast.error(error.res.data.message)
    } finally {
      setAdding(false);
    }
  };
  const getListing= async()=>{
    setLoading(true);
    try {
      let result = await axios.get(serverUrl+"/api/listing/get",{withCredentials:true})
      setListingData(result.data)
      setListingNewdata(result.data);
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false);
    }
  }
  const handleViewCard = async (id , navigate)=>{
    try {
      let result = await axios.get(serverUrl + `/api/listing/findlistingbyid/${id}`,{withCredentials:true})
      setCardDetails(result.data);
      navigate("/viewcard")
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
   getListing() 
  }, [adding , updating , deleting])
  const handleSearch = async(data)=>{
   
    try {
      let result = await axios.get(`${serverUrl}/api/listing/search?query=${data}`)
      setSearch(result.data);
    } catch (error) {
      setSearch(null);
      console.log(error)
    }
  }
  const value = {
    title, setTitle,
    description, setDescription,
    frontedImage1, setFrontedImage1,
    frontedImage2, setFrontedImage2,
    frontedImage3, setFrontedImage3,
    backendImage1, setBackendImage1,
    backendImage2, setBackendImage2,
    backendImage3, setBackendImage3,
    rent, setRent,
    city, setCity,
    landmark, setLandmark,
    category, setCategory,
    handleAddListing,
    adding,
    data , setListingData,
    getListing,
    newdata , setListingNewdata,
    handleViewCard,
    cardDetails,setCardDetails,
    updating, setUpdating,
    deleting,setDeleting,
    search,setSearch,handleSearch,
    loading
  };

  return (
    <ListingDataContext.Provider value={value}>
      {children}
    </ListingDataContext.Provider>
  );
};

export default ListingContext;