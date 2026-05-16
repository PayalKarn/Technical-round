import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    password: { type: String, default: "" },

    token: { type: String, default: "" },
    loginTime: { type: Number, default: 0 }

},{timestamps:true})

const userModel = new mongoose.model("user" , userSchema)

export default userModel