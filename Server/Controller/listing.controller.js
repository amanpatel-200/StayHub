
import uploadCloudinary from "../config/cloudinary.js";
import Listing from "../Models/listing.model.js";
import User from "../Models/user.model.js";

export const addListing = async (req, res) => {
  try {
    let host = req.userId;
     
    let { title, description, rent, city, landmark, category } = req.body;

    
    let image1, image2, image3;

    if (req.files.image1) {
      image1 = await uploadCloudinary(req.files.image1[0].path);
    }

    if (req.files.image2) {
      image2 = await uploadCloudinary(req.files.image2[0].path);
    }

    if (req.files.image3) {
      image3 = await uploadCloudinary(req.files.image3[0].path);
    }

    
    let listing = await Listing.create({
      title,
      description,
      rent,
      city,
      landmark,
      category,
      image1,
      image2,
      image3,
      host,
    });

    // Push listing into user
    let user = await User.findByIdAndUpdate(
      host,
      { $push: { listing: listing._id } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

   return res.status(200).json(listing);

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Add listing error",
      error: error.message
    });
  }
};

export const getListing = async(req,res)=>{
  try {
    let listing = await Listing.find().sort({createdAt:-1})
    res.status(200).json(listing)
  } catch (error) {
    return res.status(500).json({message:`getListing error ${error}`})
  }
}

export const findListing = async(req,res)=>{
  try {
    let{id} = req.params;

    let listing = await Listing.findById(id);
   
    if(!listing){
      return res.status(400).json({message:"listing not found" ,success:false})
    }
    return res.status(200).json(listing);
  } catch (error) {
   return res.status(500).json(`findListing error ${error}`);
  }
}

export const updateListing = async(req,res)=>{
 try {
  let {id} = req.params;  
  let { title, description, rent, city, landmark, category } = req.body;
  let image1, image2, image3;
    if (req.files.image1) {
      image1 = await uploadCloudinary(req.files.image1[0].path);
    }

    if (req.files.image2) {
      image2 = await uploadCloudinary(req.files.image2[0].path);
    }

    if (req.files.image3) {
      image3 = await uploadCloudinary(req.files.image3[0].path);
    }
    let listing = await Listing.findByIdAndUpdate(id,{
      title,
      description,
      rent,
      city,
      landmark,
      category,
      image1,
      image2,
      image3,
     
    },{new:true});
    return res.status(200).json({message:"Update Succesfully",success:true})
 } catch (error) {
  return res.status(500).json({message:`Update Listing not successfull ${error}`  })
 }
}
export const deletingListing = async (req,res)=>{
  try {
    let {id} = req.params;
    
    let listing = await Listing.findByIdAndDelete(id);
    let  user  = await User.findByIdAndUpdate(listing.host,{
      $pull:{
        listing : listing._id
      }
    } ,{new:true})
    if(!user){
      return res.status(404).json({message: "User is not found"})
    }
    return res.status(201).json({message:"Listing Deleted"})
  } catch (error) {
    return res.status(500).json({message:`Listng Delete Error ${error}`})
  }
}
export  const ratingListing = async(req,res)=>{
  try {
    let{id} = req.params;
    let{ratings} = req.body;
   
   


    let listing = await Listing.findById(id)
    if(!listing){
      return res.status(404).json({message:"listing not found"})
    }
    listing.ratings = Number(ratings);
    await listing.save();
    return res.status(200).json({ratings:listing.ratings})
  } catch (error) {
    return res.status(500).json({message:`Rating errro`},error);
  }
}

  export const search = async(req,res)=>{
  try {
    const {query} = req.query;
   
    const listing = await Listing.find({
      $or:[
        {landmark:{$regex:query,$options:"i"}},
        {city:{$regex:query,$options:"i"}},
        {title:{$regex:query,$options:"i"}},
      ],
  })
  return res.status(200).json(listing);
  } catch (error) {
    console.log(error)
    return res.status(500).json({message:"Internal server error"})
  }
}