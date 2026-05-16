import mongoose from "mongoose"

const dbConnection = async()=>{
    try {
        const database = await mongoose.connect(process.env.dbURL)
        console.log("database connected successfully")
    } catch (error) {
        console.log("Database Connection Error" ,error)
    }
}

export default dbConnection