import express from "express";
import dotenv from "dotenv"
import dbConnection from "./database/dbConnection.js";
import userRoute from "./routes/userRoutes.js";
import cors from "cors"

dotenv.config()
const app = express()

app.use(cors())
const port = process.env.PORT
app.use(express.json())
app.use("/user" , userRoute)
dbConnection()
app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})