import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { cancelBooking, createBooking, getOwnerBookings } from "../Controller/booking.controller.js";
let bookingRouter = express.Router();

bookingRouter.post("/create/:id",isAuth,createBooking);
bookingRouter.delete("/cancel/:id",isAuth,cancelBooking);
bookingRouter.get("/getBooking",isAuth,getOwnerBookings);


export default bookingRouter;