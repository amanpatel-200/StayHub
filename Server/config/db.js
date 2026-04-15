import mongoose from "mongoose";
import dotenv from "dotenv"
import { configDotenv } from "dotenv";
dotenv.config();
const connect = async ()=>{
    try {
       await mongoose.connect(process.env.MONGODB_URL);
        console.log("Data Base Connected Successfully");
    } catch (error) {
        console.log(error);
    }
}
export default connect;