import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { configDotenv } from "dotenv"
dotenv.config();
const genToken = async(userId)=>{
    try {
        let token = await jwt.sign({userId},process.env.SECRET_KEY,{expiresIn:"7d"})
        return token;
    } catch (error) {
        console.log(error)
    }
} 
export  default genToken