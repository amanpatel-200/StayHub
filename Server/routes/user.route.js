import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { getCurrentUser } from "../Controller/user.controller.js"
let userRoute = express.Router()
userRoute.get("/currentuser", isAuth,getCurrentUser)
export default userRoute