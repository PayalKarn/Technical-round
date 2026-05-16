import express from "express"
import { findUserById, login, signup } from "../controller/usercontroller.js"

const userRoute = express.Router()
userRoute.post("/signup" ,signup)
userRoute.post("/login" ,login)
userRoute.get("/findUserById" ,findUserById)
export default userRoute