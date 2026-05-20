import genToken from "../config/token.js";
import User from "../Models/user.model.js";
import bcrypt from "bcryptjs"
export const signUp = async (req,res)=>{
    try {
       let {name,email,password} = req.body
       let existUser = await User.findOne({email})
       if(existUser){
        return res.status(400).json({message:"User are Alredy Exist"});
       }
       const hashPassword = await bcrypt.hash(password,10);
       let user = await User.create({name,email,password:hashPassword});
       const token = await genToken(user._id);
       res.cookie("token",token,{
        httpOnly:true,
        sameSite: "none",
        secure:true,
        maxAge: 7*24*60*60*1000
       })
       return res.status(201).json({user,success:true});
    } catch (error) {
        return res.status(500).json({message:`signup error ${error}`})
    }
}
export const login = async (req,res) => {

     try {
       let {email,password} = req.body
        if (!email || !password ) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
       let user = await User.findOne({email}) .populate("listing","title image1 image2 image3 description rent category city landmark")
       if(!user){
        return res.status(400).json({message:"User are not Exist",success:false});
       }
       let isMatch = await bcrypt.compare(password,user.password)
       if(!isMatch){
         return res.status(400).json({message:"Password Incorrect",success:false});
       }
      
       const token = await genToken(user._id);
       res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite: "none",
        maxAge: 7*24*60*60*1000
       })

       return res.status(201).json({message:`Welcome to StayHub`,user,success:true});
    } catch (error) {
        return res.status(500).json({message:`login error ${error}`})
    }
    
}
export const logout = (req,res)=>{
    try {
        res.clearCookie("token");
        return res.status(201).json({message:`Logout Successfully`,success:true});
    } catch (error) {
       console.log(error) 
    }
}