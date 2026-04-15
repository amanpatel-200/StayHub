import express from "express"
import { configDotenv} from "dotenv";
import dotenv from "dotenv"
import connect from "./config/db.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRoute from "./routes/user.route.js";
import listingRouter from "./routes/listing.route.js";
import bookingRouter from "./routes/booking.route.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
const corsOptions = {
  origin: "https://stayhub-1-1t03.onrender.com", 
  credentials: true,  
};
app.use(cors(corsOptions));
app.use("/api/auth",authRouter);
app.use("/api/user",userRoute);
app.use("/api/listing",listingRouter);
app.use("/api/booking",bookingRouter);
const port = process.env.PORT || 4000;

 app.listen(port,()=>{
    connect();
    console.log(`server started at ${port}`);
 })
